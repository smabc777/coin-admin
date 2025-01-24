<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog v-dialogDrag :title="dialogTitle" :visible.sync="dialogVisible" append-to-body width="45%">
      <el-form ref="formRef" v-loading="formLoading" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="股票代码" prop="stockCode">
          <el-input v-model="formData.stockCode" placeholder="请输入股票代码" />
        </el-form-item>
        <el-form-item label="锁定状态 0锁定 1不锁定" prop="isLock">
          <el-input v-model="formData.isLock" placeholder="请输入锁定状态 0锁定 1不锁定" />
        </el-form-item>
        <el-form-item label="状态 1是显示 0是隐藏" prop="isShow">
          <el-input v-model="formData.isShow" placeholder="请输入状态 1是显示 0是隐藏" />
        </el-form-item>
        <el-form-item label="最小购买数量" prop="stockNum">
          <el-input v-model="formData.stockNum" placeholder="请输入最小购买数量" />
        </el-form-item>
        <el-form-item label="交易密钥" prop="password">
          <el-input v-model="formData.password" placeholder="请输入交易密钥" />
        </el-form-item>
        <el-form-item label="开始时间" prop="startTime">
          <el-date-picker v-model="formData.startTime" clearable placeholder="选择开始时间" type="date"
            value-format="timestamp" />
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-date-picker v-model="formData.endTime" clearable placeholder="选择结束时间" type="date"
            value-format="timestamp" />
        </el-form-item>
        <el-form-item label="折扣" prop="discount">
          <el-input v-model="formData.discount" placeholder="请输入折扣" />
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
import * as DzApi from '@/api/stock/stock/bulk';
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';
import TreeSelect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
  name: "DzForm",
  components: {},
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
        stockCode: undefined,
        isLock: undefined,
        isShow: undefined,
        stockNum: undefined,
        password: undefined,
        startTime: undefined,
        endTime: undefined,
        discount: undefined,
      },
      // 表单校验
      formRules: {
        isLock: [{ required: true, message: '锁定状态 0锁定 1不锁定不能为空', trigger: 'blur' }],
        isShow: [{ required: true, message: '状态 1是显示 0是隐藏不能为空', trigger: 'blur' }],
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
        try {
          const res = await DzApi.getDz(id);
          this.formData = res.data;
          this.title = "修改大宗交易";
        } finally {
          this.formLoading = false;
        }
      }
      this.title = "新增大宗交易";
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
          await DzApi.updateDz(data);
          this.$modal.msgSuccess("修改成功");
          this.dialogVisible = false;
          this.$emit('success');
          return;
        }
        // 添加的提交
        await DzApi.createDz(data);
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
        stockCode: undefined,
        isLock: undefined,
        isShow: undefined,
        stockNum: undefined,
        password: undefined,
        startTime: undefined,
        endTime: undefined,
        discount: undefined,
      };
      this.resetForm("formRef");
    }
  }
};
</script>
