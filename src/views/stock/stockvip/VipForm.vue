<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="45%"
      v-dialogDrag
      append-to-body
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        v-loading="formLoading"
        label-width="120px"
      >
        <el-form-item label="股票gid" prop="stockGid">
          <el-input v-model="formData.stockGid" placeholder="请输入股票gid" />
        </el-form-item>
        <el-form-item label="股票状态锁定" prop="isLock">
          <el-select
            v-model="formData.isLock"
            placeholder="请选择股票状态锁定"
            clearable
            size="small"
          >
            <el-option label="正常" value="0" />
            <el-option label="禁用" value="1" />
          </el-select>
          <!-- <el-input v-model="formData.isLock" placeholder="请输入股票状态锁定（0正常 、1禁用）" /> -->
        </el-form-item>
        <el-form-item label="显示" prop="isShow">
          <el-select
            v-model="formData.isShow"
            placeholder="请选择股票显示状态"
            clearable
            size="small"
          >
            <el-option label="显示" value="0" />
            <el-option label="隐藏" value="1" />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" :disabled="formLoading"
          >确 定</el-button
        >
        <el-button @click="dialogVisible = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getDictDatas, DICT_TYPE } from "@/utils/dicts";

import * as VipApi from "@/api/stockvip";
import ImageUpload from "@/components/ImageUpload";
import FileUpload from "@/components/FileUpload";
import Editor from "@/components/Editor";
import TreeSelect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
export default {
  name: "VipForm",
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
        stockGid: undefined,
        isLock: undefined,
        isShow: undefined,
        market: undefined,
        stockType: undefined,
        code: undefined,
      },
      // 表单校验
      formRules: {
        stockGid: [
          { required: true, message: "股票gid不能为空", trigger: "blur" },
        ],
        isLock: [
          {
            required: true,
            message: "股票状态锁定（0正常 、1禁用）不能为空",
            trigger: "blur",
          },
        ],
        isShow: [{ required: true, message: "显示不能为空", trigger: "blur" }],
      },
      newStockMarket: getDictDatas(DICT_TYPE.MARKET_STOCK_TYPE),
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
          const res = await VipApi.getVip(id);
          this.formData = res.data;
          this.formData.isLock = this.formData.isLock.toString();
          this.formData.isShow = this.formData.isShow.toString();
          this.title = "修改vip股票信息";
        } finally {
          this.formLoading = false;
        }
      }
      this.title = "新增vip股票信息";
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
          await VipApi.updateVip(data);
          this.$modal.msgSuccess("修改成功");
          this.dialogVisible = false;
          this.$emit("success");
          return;
        }
        // 添加的提交
        await VipApi.createVip(data);
        this.$modal.msgSuccess("新增成功");
        this.dialogVisible = false;
        this.$emit("success");
      } finally {
        this.formLoading = false;
      }
    },
    /** 表单重置 */
    reset() {
      this.formData = {
        id: undefined,
        stockGid: undefined,
        isLock: undefined,
        isShow: undefined,
        market: undefined,
        stockType: undefined,
        code: undefined,
      };
      this.resetForm("formRef");
    },
  },
};
</script>
