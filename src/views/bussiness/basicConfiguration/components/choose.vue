<!-- 下分 -->
<template>
   <TableContentBox>
    <el-form :inline="true" :model="form" class="demo-form-inline">

  <el-form-item label="充值配置">
    <el-select v-model="form.choose" >
      <el-option label="全局统一" :value="0"></el-option>
      <el-option label="单独配置" :value="1"></el-option>
    </el-select>
  </el-form-item>
  <el-form-item>
    <el-button class="btn" type="primary" @click="submitForm()"
                >保存</el-button
              >
  </el-form-item>
</el-form>


   </TableContentBox>

</template>
<script>
import { getSettingConfig, saveSettingConfig } from "@/api/public.js";
export default {


  data() {
    return {
      // 表单参数
      form: {
        choose:undefined
      },
      // 表单校验
      rules: {
        primaryLimit: [
          { required: true, message: "金额不能为空", trigger: "blur" },
        ],
      },
    };
  },

  mounted() {
    this.getList()
  },

  methods: {
    getList(){
      getSettingConfig("SUPPORT_SETTING").then((res) => {
      if (res.code === 200) {
        this.form.choose = res.data.choose;
      }
    });
    },
    /** 提交按钮 */
    submitForm() {
      saveSettingConfig("SUPPORT_SETTING", JSON.stringify(this.form))
            .then((res) => {
              if (res.code == 200) {
                this.$modal.msgSuccess(res.msg);
                this.getList();
              }
            })
            .finally(() => {
              this.cancel();
            });
    },

    // 取消按钮
    cancel() {
      this.$emit("input", false);
      // this.reset();
    },
  },
};
</script>

