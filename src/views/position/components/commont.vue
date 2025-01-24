<template>
  <div>
    <!-- <div class="card-panel-description">
      <div class="flex-item">
        <div class="card-panel-text">
          总盈亏
        </div>
        <count-to :decimals="2" :duration="2600" :end-val="userpageData.allProfitAndLose" :start-val="0"
          class="card-panel-num" />
      </div>
      <div class="flex-item">
        <div class="card-panel-text">
          总市值
        </div>
        <count-to :decimals="2" :duration="2600" :end-val="userpageData.orderTotalPrice" :start-val="0"
          class="card-panel-num" />
      </div>
      <div class="flex-item">
        <div class="card-panel-text">
          总浮动盈亏
        </div>
        <count-to :decimals="2" :duration="2600" :end-val="userpageData.profitAndLose" :start-val="0"
          class="card-panel-num" />
      </div>
    </div> -->
    <a-card :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="12" :lg="5" :sm="24">
              <a-form-item label="持仓类型">
                <a-select style="width: 10rem" v-model="queryParam.positionType" placeholder="请选择持仓类型">
                  <a-select-option :value="''">全部</a-select-option>
                  <a-select-option :value="1"> 常规交易 </a-select-option>
                  <a-select-option :value="2"> 新股转持仓 </a-select-option>
                  <a-select-option :value="3"> 大宗交易持仓 </a-select-option>
                  <a-select-option :value="6"> 系统持仓</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="5" :sm="24">
              <a-form-item label="股票类型">
                <a-select style="width: 10rem" v-model="stocktype" placeholder="请选择持仓类型">
                  <a-select-option :value="1"> 全部 </a-select-option>
                  <a-select-option value="BR"> 巴西股 </a-select-option>
                  <a-select-option value="US"> 美股 </a-select-option>

                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="5" :sm="24">
              <a-form-item label="用户Id">
                <a-input v-model="queryParam.userId" style="width: 100%" placeholder="请输入用户Id" />
              </a-form-item>
            </a-col>
            <!-- <a-col :md="12" :lg="6" :sm="24">
              <a-form-item label="用户手机号">
                <a-input v-model="queryParam.userPhone" style="width: 100%" placeholder="请输入持仓订单号" />
              </a-form-item>
            </a-col> -->
            <a-col :md="12" :lg="6" :sm="24">
              <a-form-item label="股票名称">
                <a-input v-model="queryParam.stockName" style="width: 100%" placeholder="请输入股票名称" />
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="6" :sm="24">
              <a-form-item label="持仓订单号">
                <a-input v-model="queryParam.positionSn" style="width: 100%" placeholder="请输入持仓订单号" />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row :gutter="12">
            <a-col :md="12" :lg="12" :sm="12">
              <a-form-item>
                <el-button type="primary" plain icon="el-icon-plus" v-hasPermi="['stock:user-position:business']"
                  @click="openForm()">新增</el-button>
              </a-form-item>
              <a-form-item>
                <a-button type="primary" icon="search" style="margin-left: 8px"
                  @click="; (queryParam.pageNo = 1), getlist()">查询
                </a-button>
              </a-form-item>
              <a-form-item>
                <span class="table-page-search-submitButtons">
                  <a-button @click="getqueryParam" icon="redo"> 重置</a-button>
                </span>
              </a-form-item>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>



    <a-table bordered :loading="loading" :pagination="pagination" :columns="columns" :data-source="datalist" rowKey="id"
      :scroll="{ x: 2800 }">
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
            <a-tag :color="record.positionType == 1 ? 'blue' : 'green'">
              {{
                record.positionType == 1
                  ? '常规交易持仓'
                  : record.positionType == 2
                    ? '新股转持仓'
                    : record.positionType == 3
                      ? '大宗交易持仓'
                      : '系统持仓'
              }}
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
        <a slot="action" href="javascript:;" v-hasPermi="['stock:user-position:update']"
          @click="openForm(record, 1)">订单修改</a>
        <a-divider type="vertical" />
        <a slot="action" href="javascript:;" v-hasPermi="['stock:user-position:updateSell']"
          @click="openForm(record)">修改平仓</a>
        <a-divider type="vertical" />

        <a slot="action" href="javascript:;" v-hasPermi="['stock:user-position:reject']"
          @click="getLockopenb(record.id, record.number)">{{ record.number ==
            0 ? '驳回' :
            '已驳回' }}</a>
        <a-divider type="vertical" />

        <a slot="action" href="javascript:;" v-hasPermi="['stock:user-position: updateIsLock']" @click="
          Lockvisibledialog = true
        clickpositionId = record.id
          " v-if="record.isLock == 1">锁仓</a>
        <a slot="action" href="javascript:;" v-hasPermi="['stock:user-position: updateIsLock']"
          @click="getLockopen(record.id)" v-else>开仓</a>
        <a-divider type="vertical" />
        <a slot="action" href="javascript:;" v-hasPermi="['stock:user-position:sell']"
          @click="getCompulsoryclosing(record.positionSn)">强制平仓</a>
      </template>
    </a-table>
    <a-modal title="锁仓" :width="640" :visible="Lockvisibledialog" :confirmLoading="Lockvisibleloading" @ok="getDialogok"
      @cancel="handleCancel">
      <a-form :form="Lockvisibleform" ref="createModal">
        <a-form-item>
          <a-input v-decorator="[
            'lockMsg',
            { rules: [{ required: true, message: '请输入锁仓原因！', whitespace: true }] }
          ]" placeholder="请输入锁仓原因！" />
        </a-form-item>
      </a-form>
    </a-modal>
    <a-modal cancelText="取消" okText="确认" v-model="visible" title="强制平仓" @ok="handleOk">
      <p>确定要强制平仓吗？</p>
    </a-modal>
    <!-- <el-dialog v-dialogDrag :title="dialogTitle" :visible.sync="dialogVisible" append-to-body width="45%">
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
    </el-dialog> -->
    <DzOrderForm ref="formRef" :getinit="getUser" />

  </div>
</template>
<script>
import { getUserPositionPage, positionsell, positionlock, getUserpageData, reject, priceUpdate } from '@/api/positionapi/index'
import { Modal } from 'ant-design-vue'
import moment from 'moment'
import CountTo from 'vue-count-to'
import DzOrderForm from './DzOrderForm.vue';
import { getUserProfile } from "@/api/system/user";


export default {
  components: {
    CountTo,
    DzOrderForm
  },
  data() {
    return {
      stocktype: 1,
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
          title: '股票名称',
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

        // {
        //   title: '用户手机号',
        //   dataIndex: 'userPhone',
        //   align: 'center',
        //   width: 150,
        //   scopedSlots: { customRender: 'userPhone' },
        // },

        // {
        //   title: '代理ID',
        //   dataIndex: 'agentId',
        //   align: 'center',
        //   width: 100,
        //   scopedSlots: { customRender: 'agentId' },
        // },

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
        {
          title: '浮动盈亏',
          dataIndex: 'profitAndLose',
          align: 'center',
          scopedSlots: { customRender: 'profitAndLose' }
        },
        {
          title: '总盈亏',
          dataIndex: 'allProfitAndLose',
          align: 'center',
          scopedSlots: { customRender: 'allProfitAndLose' }
        },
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
        {
          title: '杠杆倍数',
          dataIndex: 'orderLever',
          align: 'center'
        },
        {
          title: '手续费',
          dataIndex: 'orderFee',
          align: 'center'
        },
        {
          title: '印花税',
          dataIndex: 'orderSpread',
          align: 'center'
        },
        {
          title: '留仓费',
          dataIndex: 'orderStayFee',
          align: 'center'
        },
        {
          title: '留仓天数',
          dataIndex: 'orderStayDays',
          align: 'center'
        },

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
          width: 340,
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
        userPhone: undefined,
        stockType: 1,
        adminUserId: undefined,
        userType: undefined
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

  mounted() {
    this.getUser()
  },
  methods: {
    getUser() {
      getUserProfile().then(response => {
        this.queryParam.adminUserId = response.data.userId
        this.queryParam.userType = response.data.userType

        this.getlist()

      });

    },
    /** 添加/修改操作 */
    openForm(item, id) {
      this.$refs['formRef'].open(item, id);
    },
    // 资金修改
    dialogVisiblefn(item) {

      this.formData.buyOrderPrice = item.buyOrderPrice
      this.formData.orderNum = item.orderNum
      this.formData.buyOrderTime = item.buyOrderTime
      this.formData.id = item.id
      this.dialogVisible = true
    },
    // 确认修改
    submitForm() {
      priceUpdate(this.formData).then((res) => {
        console.log(res);
        if (res.code == 200) {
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
    handleOk() {
      var data = {
        positionSn: this.positionSn
      }
      positionsell(data)
        .then((res) => {
          if (res.data) {
            this.$message.success('平仓成功')

            this.getlist()

          } else {
            this.$message.error('平仓失败')
          }
        })
        .catch((error) => {
          this.$message.error('平仓失败')

          this.visible = false
        })
    },

    getLockopen(val) {
      let that = this
      Modal.confirm({
        title: '提示',
        content: '确认要解锁该持仓单?',
        cancelText: '取消',
        okText: '确认',
        onOk() {
          var data = {
            isLock: 1,
            id: val,
            lockMsg: ''
          }
          positionlock(data).then((res) => {
            if (res.data) {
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
    getLockopenb(id, type) {
      if (type == 1) return that.$message.success('已完成驳回')
      let that = this
      Modal.confirm({
        title: '提示',
        content: '确认要驳回该持仓单?',
        cancelText: '取消',
        okText: '确认',
        onOk() {
          var data = {
            id: id,
          }
          reject(data).then((res) => {
            if (res.code == 200) {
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
    getDialogok() {
      const form = this.$refs.createModal.form
      form.validateFields((errors, values) => {
        if (!errors) {
          this.Lockvisibleloading = true
          var data = {
            isLock: 0,
            lockMsg: values.lockMsg,
            id: this.clickpositionId
          }
          positionlock(data)
            .then((res) => {
              if (res.data) {
                this.Lockvisibledialog = false
                this.$message.success('操作成功')
                form.resetFields()
                this.getlist()
              } else {
                this.$message.error('操作失败')
              }
              this.Lockvisibleloading = false
            })
            .catch((error) => {
              reject(error)
            })
        }
      })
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
        accountType: '',
        userPhone: undefined,
        stockType: 'BR',
        adminUserId: undefined,
        userType: undefined
      }
      this.getUser()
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
        accountType: '',
        userPhone: undefined,
        stockType: 'BR',
        adminUserId: undefined,
        userType: undefined
      }
      this.getUser()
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
      this.queryParam.stockType = this.stocktype == 1 ? undefined : this.stocktype
      getUserPositionPage(this.queryParam).then((res) => {
        this.datalist = res.data.list
        this.pagination.total = res.data.total
        this.loading = false
      })
      // getUserpageData(this.queryParam).then((res) => {
      //   this.userpageData = res.data
      // })
    },
    onPageChange(page, pageSize) {
      this.queryParam.pageNo = page
      this.getUser()
    },
    onSizeChange(current, pageSize) {
      this.queryParam.pageNo = current
      this.queryParam.pageSize = pageSize
      this.getUser()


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
