<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="55%" v-dialogDrag append-to-body>
      <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="用户ID" prop="userId">
              <el-input v-model="formData.userId" placeholder="请输入用户id" disabled />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="用户昵称" prop="nickName">
              <el-input v-model="formData.nickName" placeholder="请输入昵称" disabled />
            </el-form-item>
          </el-col> -->

          <!-- <el-col :span="12">
            <el-form-item label="持仓订单" prop="positionSn">
              <el-input v-model="formData.positionSn" placeholder="请输入持仓订单" disabled />
            </el-form-item>
          </el-col> -->
        </el-row>
        <!-- <el-row> -->
        <!-- <el-col :span="12">
            <el-form-item label="用户手机号" prop="userPhone">
              <el-input v-model="formData.userPhone" placeholder="请输入持仓用户手机号" disabled />
            </el-form-item>
          </el-col> -->

        <!-- </el-row> -->
        <el-row>

          <el-col :span="12">
            <el-form-item label="持仓类型" prop="positionType">
              <el-select v-model="formData.positionType" placeholder="请选择持仓类型" disabled style="width: 100%;">
                <el-option label="日内交易" :value="5" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="币种" prop="currencyType">

              <el-input v-model="formData.currencyType" placeholder="请输入账户类型" disabled />

            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="订单金额" prop="orderPrice">
              <el-input v-model="formData.orderPrice" placeholder="请输入订单金额" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">

            <el-form-item label="股票类型" prop="stockType">
              <el-input disabled v-model="formData.stockType" placeholder="请选择类型" />
            </el-form-item>
          </el-col>
        </el-row>
        <div class="flex">
          <el-form-item label="股票编码" prop="symbol">
            <el-input style="width: 348px;" v-model="formData.symbol" placeholder="请输入股票编码" />
          </el-form-item>

          <el-button style="margin-bottom: 22px;margin-left: 20px;" type="primary" @click="onSubmit">查询</el-button>
        </div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="股票编码" prop="stockName">
              <el-input v-model="formData.stockName" disabled placeholder="请输入股票编码" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="股票GID" prop="stockGid">
              <el-input v-model="formData.stockGid" disabled placeholder="请输入股票gid" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="股票数量" prop="orderNum">
              <el-input @input="inputNum" type="number" :disabled="!formData.stockGid ? true : false"
                v-model="formData.orderNum" placeholder="请输入股票数量" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="涨跌类型" prop="stockStatus">
              <el-radio-group v-model="formData.stockStatus">
                <el-radio :label="1" border>买涨</el-radio>
                <el-radio :label="2" border>买跌</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>







        <el-row>
          <el-col :span="12">
            <el-form-item label="股票价格" prop="price">
              <el-input @input="inputPic" :max="priceNum" type="number" :disabled="!formData.stockGid ? true : false"
                v-model="formData.price" placeholder="请输入股票现价" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="审核状态" prop="status">
              <el-radio-group v-model="formData.status">
                <!-- <el-radio :label="0" border>待审核</el-radio> -->
                <el-radio :label="2" border>通过</el-radio>

                <el-radio :label="1" border>驳回</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>


        <el-form-item label="下单时间" prop="createTime">
          <el-date-picker clearable v-model="formData.createTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
            format="yyyy-MM-dd HH:mm:ss" placeholder="选择结束日期" />
        </el-form-item>


        <!-- <el-form-item label="市场类型" prop="market">
          <el-input v-model="formData.market" placeholder="请输入市场类型" />
        </el-form-item>
        <el-form-item label="订单描述" prop="remark">
          <el-input v-model="formData.remark" placeholder="请输入订单描述" />
        </el-form-item>


        <el-form-item label="部门ID" prop="deptId">
          <el-input v-model="formData.deptId" placeholder="请输入部门ID" />
        </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" :disabled="formLoading">确 定</el-button>
        <el-button @click="dialogVisible = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getstockList } from '@/api/positionapi';

import * as StockDayTradingApi from '@/api/stockdaytrading';
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';
import TreeSelect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { _toFixed } from '../bussiness/trade-robot/decimal';
import { number } from 'echarts';

export default {
  name: "StockDayTradingForm",
  components: {
  },
  data() {
    return {
      // 弹出层标题
      dialogTitle: "",
      // 是否显示弹出层
      dialogVisible: false,
      // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
      formLoading: false,
      // 表单参数
      formData: {
        id: undefined,
        positionType: "",
        positionSn: undefined,
        userId: undefined,
        nickName: undefined,
        userPhone: undefined,
        agentId: undefined,
        stockName: undefined,
        stockType: "BR",
        stockGid: undefined,
        stockStatus: undefined,
        price: undefined,
        market: undefined,
        remark: undefined,
        orderNum: undefined,
        orderPrice: undefined,
        currencyType: "",
        status: undefined,
        deptId: undefined,
        symbol: undefined
      },
      // 表单校验
      formRules: {
        orderNum: [{ required: true, message: '请输入股票数量', trigger: 'blur' }],
        stockGid: [{ required: true, message: '请输入股票Gid', trigger: 'blur' }],
        price: [{ required: true, message: '请输入股票价格', trigger: 'blur' }],
        stockName: [{ required: true, message: '请输入股票编码', trigger: 'blur' }],
        stockStatus: [{ required: true, message: '请选择涨跌类型', trigger: 'blur' }],
        createTime: [{ required: true, message: '请选择时间', trigger: 'blur' }],
        status: [{ required: true, message: '审核状态不能为空', trigger: 'blur' }],
      },
      priceNum: 0
    };
  },
  methods: {
    onSubmit() {

      if (!this.formData.symbol) return this.$message.error('请输入股票编码')
      let obj = {
        symbol: this.formData.symbol,
        stockType: this.formData.stockType
      }
      getstockList(obj).then((res) => {
        if (res.code == 200) {
          if (res.data.total == 0) return this.$message.error('查询失败')
          this.formData.stockGid = res.data.rows[0].symbolGid
          this.formData.price = res.data.rows[0].amount.toFixed(2)
          this.formData.stockName = res.data.rows[0].symbol

          this.formData.orderNum = parseInt(this.formData.orderPrice / this.formData.price);

          this.orderNum2 = parseInt(this.formData.orderPrice / this.formData.price);
        }
      })

    },
    inputPic(e) {
      this.formData.orderNum = parseInt(Number(this.priceNum) / Number(e))

      this.orderNum2 = parseInt(Number(this.priceNum) / Number(e))

      this.formData.orderPrice = parseInt(Number(this.formData.orderNum) * Number(e)) > this.priceNum ? this.priceNum : parseInt(Number(this.formData.orderNum) * Number(e))

      this.formData.price = Number(e) > Number(this.priceNum) ? this.priceNum : e

    },
    inputNum(e) {
      this.formData.orderNum = e > this.orderNum2 ? this.orderNum2 : e

      this.formData.orderPrice = parseInt(Number(this.formData.price) * Number(e)) > this.priceNum ? this.priceNum : parseInt(Number(this.formData.price) * Number(e))

    },
    /** 打开弹窗 */
    async open(id) {
      this.dialogVisible = true;
      this.reset();
      // 修改时，设置数据
      if (id) {
        this.formLoading = true;
        try {
          const res = await StockDayTradingApi.getStockDayTrading(id);

          this.priceNum = res.data.orderPrice

          this.formData = res.data;

          this.formData.createTime = this.parseTime(this.formData.createTime)

          if (res.data.currencyType == 'USD' || res.data.currencyType == 'USDT') {
            this.formData.stockType = 'US'
          }
          if (res.data.currencyType == 'BRL') {
            this.formData.stockType = 'BR'

          }
          this.title = "修改日内交易";
        } finally {
          this.formLoading = false;
        }
      }
      this.title = "新增日内交易";
    },
    /** 提交按钮 */
    async submitForm() {

      if (this.formData.status == 2 || this.formData.status == 0) {

        if (this.formData.orderNum < 1) return this.$message.error('股票数量小于1')

        if (this.priceNum < parseInt(this.formData.price * this.formData.orderNum)) return this.$message.error(`当前计算金额${this.formData.orderPrice}大于提交订单金额${this.priceNum}`)
        // 校验主表
        await this.$refs["formRef"].validate();
      }
      this.formLoading = true;
      try {
        const data = this.formData;
        // 修改的提交
        if (data.id) {
          await StockDayTradingApi.updateStockDayTrading(data);
          this.$modal.msgSuccess("修改成功");
          this.dialogVisible = false;
          this.$emit('success');
          return;
        }
        // 添加的提交
        await StockDayTradingApi.createStockDayTrading(data);
        this.$modal.msgSuccess("新增成功");
        this.dialogVisible = false;
        this.$emit('success');
      } finally {
        this.formLoading = false;
      }
    },
    /** 表单重置 */
    reset() {
      this.formData = {
        id: undefined,
        positionType: "5",
        positionSn: undefined,
        userId: undefined,
        nickName: undefined,
        userPhone: undefined,
        agentId: undefined,
        stockName: undefined,
        stockType: "BR",
        stockGid: undefined,
        stockStatus: undefined,
        price: undefined,
        market: undefined,
        remark: undefined,
        orderNum: undefined,
        orderPrice: undefined,
        currencyType: "",
        status: undefined,
        deptId: undefined,
      };
      this.resetForm("formRef");
    }
  }
};
</script>
<style scoped>
.flex {
  display: flex;
  align-items: center;
}
</style>
