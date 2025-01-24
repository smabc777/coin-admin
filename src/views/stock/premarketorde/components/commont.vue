<template>
  <div>

    <a-card :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">

            <a-col :md="12" :lg="5" :sm="24">
              <a-form-item label="用户Id">
                <a-input v-model="queryParam.userId" style="width: 100%" placeholder="请输入用户Id" />
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="6" :sm="24">
              <a-form-item label="用户手机号">
                <a-input v-model="queryParam.userPhone" style="width: 100%" placeholder="请输入持仓订单号" />
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="6" :sm="24">
              <a-form-item label="融资名称">
                <a-input v-model="queryParam.stockName" style="width: 100%" placeholder="请输入融资名称" />
              </a-form-item>
            </a-col>

          </a-row>
          <a-row :gutter="48">
            <a-col :md="12" :lg="5" :sm="24">
              <a-form-item label="代理id">
                <a-input v-model="queryParam.agentId" placeholder="请输入代理id" />
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="6" :sm="24">
              <a-form-item label="持仓订单号">
                <a-input v-model="queryParam.positionSn" style="width: 100%" placeholder="请输入持仓订单号" />
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="4" :sm="24">
              <a-form-item>
                <span class="table-page-search-submitButtons">
                  <a-button @click="getqueryParam" icon="redo"> 重置</a-button>
                  <a-button type="primary" icon="search" style="margin-left: 8px"
                    @click="; (queryParam.pageNo = 1), getlist()">查询
                  </a-button>
                </span>
              </a-form-item>
            </a-col>
          </a-row>

        </a-form>
      </div>
    </a-card>



    <a-table bordered :loading="loading" :pagination="pagination" :columns="columns" :data-source="datalist" rowKey="id"
      :scroll="{ x: 2000 }">
      <span slot="stockName" slot-scope="text, record">
        <template>
          <div>
            <span style="margin-right: 10px">{{ record.stockName }}</span>
            <a-tag :color="record.stockPlate == '科创'
      ? 'blue'
      : !record.stockPlate
        ? 'orange'
        : record.stockPlate == '创业'
          ? 'pink'
          : 'purple'
      ">
              {{
      record.stockPlate == '科创'
        ? '科创'
        : !record.stockPlate
          ? '股票'
          : record.stockPlate
    }}
            </a-tag>
            <p>({{ record.stockCode }})</p>
          </div>
        </template>
      </span>
      <span slot="positionType" slot-scope="text, record">
        <template>
          <div>
            <a-tag :color="record.positionType == 6 ? 'blue' : 'green'">
              {{
      record.positionType == 6 ? "系统持仓" : '常规持仓'

    }}
            </a-tag>
          </div>
        </template>
      </span>

      <span slot="number" slot-scope="text, record">
        <template>

          <div>
            <a-tag :color="record.number == 2 ? 'green' : 'red'">
              {{ record.number == 2 ? '待审核' : '审核失败' }}
            </a-tag>
          </div>
        </template>
      </span>
      <span slot="orderDirection" slot-scope="text, record">
        <template>
          <!-- <div v-if="['galaxycap'].includes(_getConfig('_APP_ENV'))">
            <a-tag color="green">
              {{ record.orderDirection == 1 ? '买入' : '卖出' }}
            </a-tag>
          </div> -->
          <div>
            <a-tag :color="record.orderDirection == '买涨' ? 'red' : 'green'">
              {{ record.orderDirection }}
            </a-tag>
          </div>
        </template>
      </span>
      <span slot="now_price" slot-scope="text, record">
        <template>
          <div>
            <p :class="Number(record.now_price) - record.buyOrderPrice < 0
      ? 'greens'
      : Number(record.now_price) - record.buyOrderPrice > 0
        ? 'reds'
        : ''
      ">
              {{ record.now_price }}
            </p>
          </div>
        </template>
      </span>
      <span slot="profitAndLose" slot-scope="text">
        <template>
          <div>
            <p :class="text < 0 ? 'greens' : text > 0 ? 'reds' : ''">
              {{ text }}
            </p>
          </div>
        </template>
      </span>
      <span slot="allProfitAndLose" slot-scope="text">
        <template>
          <div>
            <p :class="text < 0 ? 'greens' : text > 0 ? 'reds' : ''">
              {{ text }}
            </p>
          </div>
        </template>
      </span>

      <template slot="action" slot-scope="text, record">
        <!-- <a slot="action" href="javascript:;" @click="dialogVisiblefn(record)">资金修改</a>
                <a-divider type="vertical" /> -->
        <a slot="action" href="javascript:;" @click="getLockopenb(record.id, record.number, 0)">{{ record.number ==
      2 ? '通过' :
      '已驳回' }}</a>
        <a-divider type="vertical" />

        <a v-if="record.number != 7" slot="action" href="javascript:;"
          @click="getLockopenb(record.id, record.number, 7)">驳回</a>
      </template>
    </a-table>


    <el-dialog v-dialogDrag :title="dialogTitle" :visible.sync="dialogVisible" append-to-body width="45%">
      <el-form ref="formRef" v-loading="formLoading" :inline="true" :model="formData" :rules="formRules"
        label-width="120px">
        <el-form-item label="买入价格" prop="buyOrderPrice">
          <el-input v-model="formData.buyOrderPrice" />
        </el-form-item>
        <el-form-item label="买入数量" prop="orderNum">
          <el-input v-model="formData.orderNum" />
        </el-form-item>
        <el-form-item label="买入时间" prop="buyOrderTime">
          <el-date-picker v-model="formData.buyOrderTime" clearable placeholder="选择结束时间" type="datetime"
            value-format="timestamp" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="formLoading" type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="dialogVisible = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { getUserPositionPage, positionsell, positionlock, getUserpageData, updateUserPosition, priceUpdate } from '@/api/premarketorde/index'
import { Modal } from 'ant-design-vue'
import moment from 'moment'
import CountTo from 'vue-count-to'

export default {
  components: {
    CountTo
  },
  data() {
    return {
      // 表单校验
      formRules: {
        buyOrderPrice: [{ required: true, message: '价格不能为空', trigger: 'blur' }],
        orderNum: [{ required: true, message: '数量不能为空', trigger: 'blur' }],
        buyOrderTime: [{ required: true, message: '时间不能为空', trigger: 'blur' }],
      },
      // 表单参数
      formData: {
        buyOrderPrice: undefined,
        orderNum: undefined,
        buyOrderTime: undefined,
        sellOrderPrice: null,
        sellOrderTime: null,
        id: null
      },
      dialogVisible: false,
      visible: false,
      columns: [
        {
          title: '融资名称',
          dataIndex: 'stockName',
          align: 'center',
          width: 260,
          scopedSlots: { customRender: 'stockName' }
        },
        {
          title: '持仓类型',
          dataIndex: 'positionType',
          align: 'center',
          scopedSlots: { customRender: 'positionType' }
        },
        {
          title: '用户名称（ID）',
          dataIndex: 'nickName',
          align: 'center',
          customRender: (text, row, index) => {
            return `${row.nickName}（${row.userId}）`
          }
        },

        {
          title: '用户手机号',
          dataIndex: 'userPhone',
          align: 'center',
          width: 150,
          scopedSlots: { customRender: 'userPhone' },
        },

        {
          title: '代理ID',
          dataIndex: 'agentId',
          align: 'center',
          width: 100,
          scopedSlots: { customRender: 'agentId' },
        },

        {
          title: '持仓订单号（ID）',
          dataIndex: 'positionSn',
          align: 'center',
          width: 250,
          customRender: (text, row, index) => {
            return `${row.positionSn}（${row.id}）`
          }
        },
        {
          title: '审核状态',
          dataIndex: 'number',
          align: 'center',
          scopedSlots: { customRender: 'number' }
        },
        {
          title: '买卖方向',
          dataIndex: 'orderDirection',
          align: 'center',
          scopedSlots: { customRender: 'orderDirection' }
        },
        {
          title: '买入价',
          dataIndex: 'buyOrderPrice',
          align: 'center',
          customRender: (text, row, index) => {
            return text.toFixed(2)
          }
        },

        // {
        //     title: '现价',
        //     dataIndex: 'now_price',
        //     align: 'center',
        //     scopedSlots: { customRender: 'now_price' }
        // },
        // {
        //     title: '浮动盈亏',
        //     dataIndex: 'profitAndLose',
        //     align: 'center',
        //     scopedSlots: { customRender: 'profitAndLose' }
        // },
        // {
        //     title: '总盈亏',
        //     dataIndex: 'allProfitAndLose',
        //     align: 'center',
        //     scopedSlots: { customRender: 'allProfitAndLose' }
        // },
        {
          title: '数量（股）',
          dataIndex: 'orderNum',
          align: 'center'
        },
        {
          title: '总市值',
          dataIndex: 'orderTotalPrice',
          align: 'center'
        },
        // {
        //     title: '杠杆倍数',
        //     dataIndex: 'orderLever',
        //     align: 'center'
        // },
        // {
        //     title: '手续费',
        //     dataIndex: 'orderFee',
        //     align: 'center'
        // },
        // {
        //     title: '印花税',
        //     dataIndex: 'orderSpread',
        //     align: 'center'
        // },
        // {
        //     title: '留仓费',
        //     dataIndex: 'orderStayFee',
        //     align: 'center'
        // },
        // {
        //     title: '留仓天数',
        //     dataIndex: 'orderStayDays',
        //     align: 'center'
        // },

        {
          title: '买入时间',
          dataIndex: 'buyOrderTime',
          align: 'center',
          width: 180,
          customRender: (text, row, index) => {
            return text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : ''
          }
        },

        {
          title: '操作',
          key: 'action',
          align: 'center',
          fixed: 'right',
          width: 160,
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 表头
      pagination: {
        total: 0,
        pageSize: 10, // 每页中显示10条数据
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'], // 每页中显示的数据
        onShowSizeChange: (current, pageSize) => this.onSizeChange(current, pageSize), // 改变每页数量时更新显示
        onChange: (page, pageSize) => this.onPageChange(page, pageSize), // 点击页码事件
        showTotal: (total) => `共有 ${total} 条数据` // 分页中显示总的数据
      },
      loading: false,
      queryParam: {
        pageNo: 1,
        pageSize: 10,
        positionType: '',
        agentId: undefined,
        userId: '',
        positionSn: '',
        state: 0,
        accountType: '',
        userPhone: undefined
      },
      datalist: [],
      agentlist: [],
      agentloading: false,
      Lockvisibledialog: false,
      Lockvisibleloading: false,
      Lockvisibleform: this.$form.createForm(this),
      clickpositionId: '',
      agentqueryParam: {
        pageNo: 1,
        pageSize: 100
      },
      positionSn: '',
      type: 1,
      userpageData: {}
    }
  },
  created() { },
  mounted() {
    this.getlist()
  },

  methods: {

    // 确认修改
    submitForm() {
      priceUpdate(this.formData).then((res) => {
        console.log(res);
        if (res.code == 0) {
          this.$message.success('修改成功')
          this.getlist()
          this.dialogVisible = false
        }
      })

    },
    getCompulsoryclosing(val) {
      this.positionSn = val
      this.visible = true
    },
    getLockopenb(id, type, num) {
      let that = this
      Modal.confirm({
        title: '提示',
        content: `确认要${num == 0 ? '通过' : '驳回'}该订单?`,
        cancelText: '取消',
        okText: '确认',
        onOk() {
          var data = {
            id: id,
            number: num
          }
          priceUpdate(data).then((res) => {
            if (res.code == 0) {
              that.$message.success('操作成功')
              that.getlist()
            } else {
              that.$message.error('操作失败')
            }
          })
        },
        onCancel() { }
      })
    },
    handleCancel() {
      this.Lockvisibledialog = false
      const form = this.$refs.createModal.form
      form.resetFields()
    },

    getinit() {
      this.queryParam = {
        pageNo: 1,
        pageSize: 10,
        positionType: '',
        agentId: undefined,
        userId: '',
        positionSn: '',
        state: 0,
        userPhone: undefined
      }
      this.getlist()
    },
    getqueryParam() {
      this.queryParam = {
        pageNo: 1,
        pageSize: 10,
        positionType: '',
        agentId: undefined,
        userId: '',
        positionSn: '',
        state: 0,
        userPhone: undefined
      }
      this.getlist()
    },
    getagentlist() {
      var that = this
      this.agentloading = true
      // nextagent(this.agentqueryParam).then(res => {
      //     this.agentlist = res.data.list
      //     setTimeout(() => {
      //         that.agentloading = false
      //     }, 500)
      // })
    },
    getlist() {
      this.loading = true
      getUserPositionPage(this.queryParam).then((res) => {
        this.datalist = res.data.list
        this.pagination.total = res.data.total
        this.loading = false
      })

    },
    onPageChange(page, pageSize) {
      this.queryParam.pageNo = page
      this.getlist()
    },
    onSizeChange(current, pageSize) {
      this.queryParam.pageNo = current
      this.queryParam.pageSize = pageSize
      this.getlist()
    }
  }
}
</script>
<style scoped lang="scss">
.greens {
  color: #52c41a;
}

.reds {
  color: #f5222d;
}




.card-panel-description {
  font-weight: bold;
  display: flex;

  .card-panel-text {
    line-height: 18px;
    color: rgba(0, 0, 0, 0.45);
    font-size: 16px;

  }

  .card-panel-num {
    font-size: 20px;
  }
}

.flex-item {
  text-align: center;
  margin-right: 20px;
  padding: 20px 60px;
  border-radius: 6px;
  border: 1px solid #eee;
}
</style>
