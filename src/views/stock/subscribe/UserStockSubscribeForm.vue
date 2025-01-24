<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog v-dialogDrag :title="dialogTitle" :visible.sync="dialogVisible" append-to-body width="45%">
      <el-form ref="formRef" v-loading="formLoading" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="订单id" prop="orderNo">
          <el-input :disabled="isid != '' ? true : false" v-model="formData.orderNo" placeholder="请输入订单id" />
        </el-form-item>

        <el-form-item label="新股代码" prop="newCode">
          <el-input :disabled="isid != '' ? true : false" v-model="formData.newCode" placeholder="请输入新股代码" />
        </el-form-item>
        <el-form-item label="新股ID" prop="newId">
          <el-input :disabled="isid != '' ? true : false" v-model="formData.newId" placeholder="请输入新股ID" />
        </el-form-item>
        <el-form-item label="申购数量" prop="applyNums">
          <el-input :disabled="isid != '' ? true : false" v-model="formData.applyNums" placeholder="请输入申购数量" />
        </el-form-item>
        <el-form-item label="中签数量" prop="applyNumber">
          <el-input v-model="formData.applyNumber" placeholder="请输入中签数量" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formDatastatus">
            <el-radio label="1">已认购</el-radio>
            <el-radio label="2">未中签</el-radio>
            <el-radio label="3">已中签</el-radio>
            <el-radio label="4">已缴纳</el-radio>
            <!-- <el-radio label="5">已转持仓</el-radio> -->
          </el-radio-group>
        </el-form-item>
        <!-- <el-form-item label="缴费方式" prop="status" v-if="formDatastatus == 3">
          <el-radio-group v-model="formData.paymentType">
            <el-radio label="0">手动缴费</el-radio>
            <el-radio label="1">立即缴费</el-radio>
          </el-radio-group>
        </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="formLoading" type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="dialogVisible = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import * as UserStockSubscribeApi from '@/api/stock/stock/subscribe';
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';
import TreeSelect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
  name: "UserStockSubscribeForm",
  components: {},
  data() {
    return {
      isid: '',
      // 弹出层标题
      dialogTitle: "",
      // 是否显示弹出层
      dialogVisible: false,
      // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
      formLoading: false,
      formDatastatus: "",
      // 表单参数
      formData: {
        id: undefined,
        orderNo: undefined,
        phone: undefined,
        newCode: undefined,
        applyNums: undefined,
        applyNumber: undefined,
        status: undefined,
        paymentType: 1,
        newId: undefined

      },
      // 表单校验
      formRules: {
        phone: [{ required: true, message: '用户手机号不能为空', trigger: 'blur' }],
        newCode: [{ required: true, message: '新股代码不能为空', trigger: 'blur' }],
        applyNums: [{ required: true, message: '申购数量不能为空', trigger: 'blur' }],
        status: [{
          required: true,
          message: '状态：1、已认购，2、未中签，3、已中签，4、已缴纳 5.已转持仓不能为空',
          trigger: 'blur'
        }],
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

          const res = await UserStockSubscribeApi.getUserStockSubscribe(id);
          this.formData = res.data;
          this.formDatastatus = (this.formData.status).toString()
          this.title = "修改用户新股申购";
        } finally {
          this.formLoading = false;
        }
      } else {
        this.isid = ''
      }
      this.title = "新增用户新股申购";
    },
    /** 提交按钮 */
    async submitForm() {
      // 校验主表
      await this.$refs["formRef"].validate();
      this.formLoading = true;
      try {
        const data = this.formData;

        this.formData.paymentType = this.formDatastatus == 3 ? 1 : 0
        this.formData.status = this.formDatastatus
        // 修改的提交
        if (data.id) {
          this.formData.newId = data.newId

          await UserStockSubscribeApi.updateUserStockSubscribe(data);
          this.$modal.msgSuccess("修改成功");
          this.dialogVisible = false;
          this.$emit('success');
          return;
        }
        // 添加的提交
        await UserStockSubscribeApi.createUserStockSubscribe(data);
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
        orderNo: undefined,
        phone: undefined,
        newCode: undefined,
        applyNums: undefined,
        applyNumber: undefined,
        status: undefined,
        newId: undefined
      };
      this.resetForm("formRef");
    }
  }
};
</script>
