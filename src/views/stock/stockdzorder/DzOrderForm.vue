<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="45%" v-dialogDrag append-to-body>
      <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="130px">
        <el-form-item label="用户id" prop="userId">
          <el-input :disabled="isid == '' ? false : true" v-model="formData.userId" placeholder="请输入用户id" />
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
        <el-form-item v-if="!['cmmetrics'].includes(_getConfig('_APP_ENV'))" label="大宗交易折扣" prop="discount">
          <el-input v-model="formData.discount" placeholder="请输入大宗交易折扣" />
        </el-form-item>
        <el-form-item label="股票交易数量" prop="transactionNum">
          <el-input v-model="formData.transactionNum" placeholder="请输入股票交易数量" />
        </el-form-item>
        <el-form-item v-if="['cmmetrics'].includes(_getConfig('_APP_ENV'))" label="价格" prop="vipPrice">
          <el-input v-model="formData.vipPrice" placeholder="请输入价格" />
        </el-form-item>

        <!-- <el-form-item label="购买现价" prop="price">
                    <el-input v-model="formData.price" placeholder="请输入购买现价" />
                </el-form-item> -->
        <!-- <el-form-item label="股票名称" prop="stockName">
                    <el-input v-model="formData.stockName" placeholder="请输入股票名称" />
                </el-form-item> -->
        <!-- <el-form-item label="类型" prop="stockType">
                    <el-select v-model="formData.stockType" placeholder="请选择类型">
                        <el-option label="请选择字典生成" value="" />
                    </el-select>
                </el-form-item> -->
        <el-form-item label="股票gid" prop="stockGid">
          <el-input :disabled="isid == '' ? false : true" v-model="formData.stockGid" placeholder="请输入股票gid" />
        </el-form-item>

        <el-form-item label="锁定状态" prop="isLock">
          <el-select v-model="formData.isLock" placeholder="请选择类型">
            <el-option label="锁定" :value="0">
            </el-option>
            <el-option label="不锁定" :value="1">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="isShow">
          <!-- <el-input v-model="formData.isShow" placeholder="请输入状态 1是显示 0是隐藏" /> -->
          <el-select v-model="formData.isShow" placeholder="请选择类型">
            <el-option label="隐藏" :value="0">
            </el-option>
            <el-option label="显示" :value="1">
            </el-option>
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="市场类型" prop="market">
                    <el-input v-model="formData.market" placeholder="请输入市场类型" />
                </el-form-item> -->
        <el-form-item label="订单描述" prop="remark">
          <el-input v-model="formData.remark" placeholder="请输入订单描述" />
        </el-form-item>
        <!-- <el-form-item label="预留字段" prop="param">
                    <el-input v-model="formData.param" placeholder="请输入预留字段" />
                </el-form-item>
                <el-form-item label="预留数字" prop="number">
                    <el-input v-model="formData.number" placeholder="请输入预留数字" />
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
import { _getConfig } from "@/utils/public";

import * as DzOrderApi from '@/api/stock/stockdzorder';

import "@riophae/vue-treeselect/dist/vue-treeselect.css";
export default {
  name: "DzOrderForm",
  components: {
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
        userId: undefined,
        userName: undefined,
        agentId: undefined,
        dzId: undefined,
        discount: 1,
        transactionNum: undefined,
        price: undefined,
        stockName: undefined,
        stockType: undefined,
        stockGid: undefined,
        isLock: undefined,
        isShow: undefined,
        market: undefined,
        remark: undefined,
        param: undefined,
        number: undefined,
        vipPrice: undefined
      },
      // 表单校验
      formRules: {
        userId: [{ required: true, message: '用户ID不能为空', trigger: 'blur' }],
        discount: [{ required: true, message: '大宗交易折扣不能为空', trigger: 'blur' }],
        transactionNum: [{ required: true, message: '股票交易数量不能为空', trigger: 'blur' }],
        isLock: [{ required: true, message: '锁定状态 0锁定 1不锁定不能为空', trigger: 'blur' }],
        isShow: [{ required: true, message: '状态 1是显示 0是隐藏不能为空', trigger: 'blur' }],
        stockGid: [{ required: true, message: '请输入股票gid', trigger: 'blur' }],
        vipPrice: [{ required: true, message: '请输入价格', trigger: 'blur' }],


      },
    };
  },
  methods: {
    /** 打开弹窗 */
    async open(id) {
      this.dialogVisible = true;
      this.reset();
      // 修改时，设置数据
      if (id) {
        this.formLoading = true;
        this.isid = id
        try {
          const res = await DzOrderApi.getDzOrder(id);
          this.formData = res.data;
          this.title = "修改大宗交易订单";
        } finally {
          this.formLoading = false;
        }
      } else {
        this.isid = ''
      }
      this.title = "新增大宗交易订单";
    },
    /** 提交按钮 */
    async submitForm() {
      // 校验主表
      await this.$refs["formRef"].validate();
      this.formLoading = true;
      try {
        const data = this.formData;
        // 修改的提交
        if (data.id) {
          await DzOrderApi.updateDzOrder(data);
          this.$modal.msgSuccess("修改成功");
          this.dialogVisible = false;
          this.$emit('success');
          return;
        }

        data.discount = 1

        // 添加的提交
        await DzOrderApi.createDzOrder(data);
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
        userId: undefined,
        userName: undefined,
        agentId: undefined,
        dzId: undefined,
        discount: undefined,
        transactionNum: undefined,
        price: undefined,
        stockName: undefined,
        stockType: undefined,
        stockGid: undefined,
        isLock: undefined,
        isShow: undefined,
        market: undefined,
        remark: undefined,
        param: undefined,
        number: undefined,
        vipPrice: undefined
      };
      this.resetForm("formRef");
    }
  }
};
</script>
