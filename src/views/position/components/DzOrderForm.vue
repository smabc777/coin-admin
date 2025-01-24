<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog @close="close" :title="dialogTitle" :visible.sync="dialogVisible" width="45%" v-dialogDrag
      append-to-body>
      <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="100px">
        <el-form-item label="用户id" prop="userId">
          <el-input v-model="formData.userId" :disabled="id ? true : false" placeholder="请输入用户id" />
        </el-form-item>
        <!-- <el-form-item label="用户姓名" prop="userName">
                    <el-input v-model="formData.userName" placeholder="请输入用户姓名" />
                </el-form-item>
                <el-form-item label="用户所属代理" prop="agentId">
                    <el-input v-model="formData.agentId" placeholder="请输入用户所属代理" />
                </el-form-item>
                <el-form-item label="大宗股票ID" prop="dzId">
                    <el-input v-model="formData.dzId" placeholder="请输入大宗股票ID" />
                </el-form-item> -->
        <div v-if="!id">
          <div class="flex">
            <el-form-item label="股票编码" prop="symbol">
              <el-input style="width: 160px;" v-model="formData.symbol" placeholder="请输入股票编码" />
            </el-form-item>
            <el-form-item label="股票类型" prop="stockType">
              <el-select v-model="formData.stockType" placeholder="请选择股票类型">
                <el-option label="巴西股" value="BR">
                </el-option>
                <el-option label="美股" value="US">
                </el-option>
              </el-select>
            </el-form-item>
            <el-button style="margin-bottom: 22px;margin-left: 20px;" type="primary" @click="onSubmit">查询</el-button>
          </div>

          <el-form-item label="股票现价" prop="nowPrice">
            <el-input :disabled="!formData.nowPrice ? true : false" v-model="formData.nowPrice" placeholder="请输入股票现价" />
          </el-form-item>
          <el-form-item label="股票编码" prop="symbol">
            <el-input v-model="formData.symbol" disabled placeholder="请输入股票编码" />
          </el-form-item>
          <!-- <el-form-item label="类型" prop="stockType">
                    <el-select v-model="formData.stockType" placeholder="请选择类型">
                        <el-option label="请选择字典生成" value="" />
                    </el-select>
                </el-form-item> -->
          <el-form-item label="股票Gid" prop="stockGid">
            <el-input disabled v-model="formData.stockGid" placeholder="请输入股票Gid" />
          </el-form-item>
        </div>

        <el-form-item v-if="flag == ''" label="买入数量" prop="buyNum">
          <el-input v-model="formData.buyNum" placeholder="请输入买入" />
        </el-form-item>
        <el-form-item v-if="!id" label="委托类型" prop="businessType">
          <el-select v-model="formData.businessType" placeholder="请选择类型">
            <el-option label="市价委托" :value="2"></el-option>
            <el-option label="限价委托" :value="1">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="flag == ''" label="交易类型" prop="buyType">
          <el-select v-model="formData.buyType" placeholder="请选择类型">
            <el-option label="买多" value="1">
            </el-option>
            <el-option label="买空" value="2">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="id && flag == ''" label="买入价格">
          <el-input v-model="formData.nowPrice" disabled placeholder="请输入买入价格" />
        </el-form-item>

        <el-form-item v-if="id && flag == ''" label="卖出价格" prop="nowPrice">
          <el-input v-model="formData.sellOrderPrice" placeholder="请输入卖出价格" />
        </el-form-item>
        <el-form-item v-if="flag != 2" label="买入时间" prop="addTime">
          <el-date-picker clearable v-model="formData.addTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
            format="yyyy-MM-dd HH:mm:ss" placeholder="选择时间" />
        </el-form-item>
        <el-form-item v-if="id && flag != 1 || flag == 2" label="卖出时间" prop="sellOrderTime">
          <el-date-picker clearable v-model="formData.sellOrderTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
            format="yyyy-MM-dd HH:mm:ss" placeholder="选择时间" />
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" :disabled="formLoading">确 定</el-button>
        <el-button @click="dialogVisible = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getstockList, userPositionbuy, wtupdate, wtupdateput } from '@/api/positionapi';
import { Modal } from 'ant-design-vue'

import "@riophae/vue-treeselect/dist/vue-treeselect.css";
export default {
  name: "DzOrderForm",
  components: {
  },
  props: {
    getinit: {
      type: Function
    }

  },
  data() {
    return {
      isid: '',
      // 弹出层标题
      dialogTitle: "",
      // 是否显示弹出层
      dialogVisible: false,
      // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
      formLoading: false,
      // 表单参数
      formData: {
        id: undefined,
        stockType: undefined,
        userId: undefined,
        businessType: undefined,
        symbol: undefined,
        buyType: undefined,
        nowPrice: undefined,
        stockGid: undefined,
        buyNum: undefined,
        lever: 1,
        addTime: undefined,
        sellOrderTime: undefined,
        positionSn: undefined,
        sellOrderPrice: undefined
      },
      // 表单校验
      formRules: {
        stockGid: [{ required: true, message: 'gid不能为空', trigger: 'blur' }],

        addTime: [{ required: true, message: '买入时间不能为空', trigger: 'blur' }],
        buyNum: [{ required: true, message: '数量不能为空', trigger: 'blur' }],
        businessType: [{ required: true, message: '类型不能为空', trigger: 'blur' }],
        buyType: [{ required: true, message: '类型不能为空', trigger: 'blur' }],


        userId: [{ required: true, message: '用户ID不能为空', trigger: 'blur' }],
        nowPrice: [{ required: true, message: '价格不能为空', trigger: 'blur' }],
        sellOrderPrice: [{ required: true, message: '卖出价格不能为空', trigger: 'blur' }],
        sellOrderTime: [{ required: true, message: '卖出时间不能为空', trigger: 'blur' }],



      },
      id: undefined,
      flag: ''
    };
  },
  methods: {
    close() {
      this.reset()

      this.flag = ''
    },
    onSubmit() {
      console.log(this.formData, 'nnnnnnn');

      if (!this.formData.symbol || !this.formData.stockType) return this.$message.error('请输入股票编码或者类型')
      let obj = {
        symbol: this.formData.symbol,
        stockType: this.formData.stockType
      }

      getstockList(obj).then((res) => {

        if (res.code == 200) {
          if (res.data.total == 0) return this.$message.error('查询失败')
          this.formData.stockGid = res.data.rows[0].symbolGid
          this.formData.nowPrice = res.data.rows[0].amount
          this.formData.symbol = res.data.rows[0].symbol

        }

      })

    },

    /** 打开弹窗 */
    async open(item, flag) {
      if (flag) {
        this.flag = flag
      }
      console.log(item, '.......9999');

      this.id = undefined
      this.dialogTitle = '添加股票持仓'
      if (item?.id) {
        this.dialogTitle = '修改股票持仓'
        this.id = item.id
        this.formData.id = item.id
        this.formData.buyNum = item.orderNum
        this.formData.buyType = item.orderDirection == '买涨' ? '1' : '2'
        this.formData.addTime = item.buyOrderTime
        this.formData.userId = item.userId
        this.formData.sellOrderTime = item.sellOrderTime
        this.formData.nowPrice = item.buyOrderPrice
        this.formData.positionSn = item.positionSn




      }
      this.dialogVisible = true;
    },

    getLockopen(val, flag) {
      let that = this
      Modal.confirm({
        title: '提示',
        content: '确认要修改该持仓单?',
        cancelText: '取消',
        okText: '确认',
        onOk() {
          wtupdate(val).then((res) => {
            if (res.data) {
              this.$modal.msgSuccess("修改成功");
              this.getinit()
              this.reset()
            } else {
              that.$message.error('修改失败')
            }
          })
        },
        onCancel() { }
      })
    },
    /** 提交按钮 */
    async submitForm() {
      // 校验主表
      await this.$refs["formRef"].validate();
      this.formLoading = true;
      try {
        const data = this.formData;
        // 添加的提交
        if (this.id) {
          let that = this
          // 判断是否平仓或者修改持仓时间
          let obj
          if (this.flag == 1 || this.flag == 2) {
            obj = {
              id: data.id,
              buyOrderTime: data.addTime,
              positionSn: data.positionSn,
              sellOrderTime: data.sellOrderTime
            }
            const res = await wtupdateput(obj)
            if (res.code == 200) {
              that.$modal.msgSuccess("修改成功");
              that.dialogVisible = false;

              that.getinit()
              that.reset()
            }
          } else {
            obj = {
              orderNum: +data.buyNum,
              orderDirection: data.buyType == 1 ? '买涨' : '买跌',
              id: data.id,
              buyOrderTime: data.addTime,
              userId: data.userId,
              sellOrderTime: data.sellOrderTime,
              positionSn: data.positionSn,
              sellOrderPrice: data.sellOrderPrice
            }
            that.dialogVisible = false;
            Modal.confirm({
              title: '提示',
              content: '确认要修改该持仓单?',
              cancelText: '取消',
              okText: '确认',
              onOk() {
                wtupdate(obj).then((res) => {
                  if (res.code == 200) {
                    that.$modal.msgSuccess("修改成功");
                    that.getinit()
                    that.reset()
                  } else {
                    that.$message.error('修改失败')
                  }
                })
              },
              onCancel() { }
            })
          }
        } else {
          let that = this
          that.dialogVisible = false;
          Modal.confirm({
            title: '提示',
            content: '确认要添加该持仓单?',
            cancelText: '取消',
            okText: '确认',
            onOk() {
              userPositionbuy(data).then((res) => {
                console.log(res.code, '999999');
                if (res.code == 200) {
                  that.$modal.msgSuccess("新增成功");
                  that.getinit()
                  that.reset()
                } else {
                  that.$message.error('新增失败')
                }
              })
            },
            onCancel() { }
          })
        }
      } finally {
        this.formLoading = false;
      }
    },
    /** 表单重置 */
    reset() {
      this.formData = {
        id: undefined,
        stockType: undefined,
        userId: undefined,
        businessType: undefined,
        symbol: undefined,
        buyType: undefined,
        nowPrice: undefined,
        stockGid: undefined,
        buyNum: undefined,
        lever: 1,
        addTime: undefined,
        sellOrderTime: undefined,
        positionSn: undefined,
        sellOrderPrice: undefined
      };
      this.resetForm("formRef");
    }
  }
};
</script>
<style lang="scss" scoped>
.flex {
  display: flex;
  align-items: center;
}
</style>
