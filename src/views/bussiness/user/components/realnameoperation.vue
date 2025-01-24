<!-- 控输赢 -->

<template>
  <el-dialog title="实名认证" :visible.sync="visible" width="60%" append-to-body @close="cancel">
    <el-form ref="formRef" :model="formData" :rules="rules" label-width="120px">
      <el-form-item label="用户ID">
        <el-input disabled v-model.number="formData.userId">
        </el-input>
      </el-form-item>
      <el-form-item label="姓名" prop="realName">
        <el-input v-model.number="formData.realName" placeholder="请输入姓名">
        </el-input>
      </el-form-item>
      <el-form-item label="证件类型" prop="cardType">
        <el-select v-model="formData.cardType" placeholder="请选择证件类型" style="width: 100%">
          <el-option label="身份证" :value="1"></el-option>
          <el-option label="护照" :value="2"></el-option>
          <el-option label="驾驶证" :value="3"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="证件号" prop="idCard">
        <el-input v-model.number="formData.idCard" placeholder="请输入证件号">
        </el-input>
      </el-form-item>
      <el-form-item label="国家" prop="country">
        <el-select v-model="formData.country" placeholder="请选择国家" style="width: 100%">
          <el-option label="巴西" value="巴西"></el-option>
        </el-select>
      </el-form-item>
      <div class="flex">
        <el-form-item label="证件照(正面)" prop="frontUrl">
          <ImageUpload ref="imgg1" :limit="1" v-model="formData.frontUrl"></ImageUpload>
        </el-form-item>
        <el-form-item label="证件照(反面)" prop="backUrl">
          <ImageUpload ref="imgg2" :limit="1" v-model="formData.backUrl"></ImageUpload>
        </el-form-item>
        <el-form-item label="证件照(手持)" prop="handelUrl">
          <ImageUpload ref="imgg3" :limit="1" v-model="formData.handelUrl"></ImageUpload>
        </el-form-item>
      </div>


    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="submitForm">确 定</el-button>
      <el-button @click="cancel">取 消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { addUploadKYC } from "@/api/bussiness/user.js";

export default {
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    user: {
      type: Object,
      default: () => { },
    },
  },

  watch: {
    user: {
      handler(newVal) {
        if (this.value) {
          this.formData.userId = newVal.userId
        }
      },
      immediate: true,
      deep: true,
    },
  },
  data() {
    return {
      // 资产列表
      assetList: [],
      // 表单校验
      rules: {
        realName: [{ required: true, message: "姓名不能为空", trigger: "blur" }],
        country: [{ required: true, message: "国家不能为空", trigger: "blur" }],
        idCard: [{ required: true, message: "证件号不能为空", trigger: "blur" }],
        cardType: [{ required: true, message: "类型不能为空", trigger: "blur" }],

        frontUrl: [{ required: true, message: "请上传正面照", trigger: "blur" }],
        backUrl: [{ required: true, message: "请上传反面照", trigger: "blur" }],

        handelUrl: [{ required: true, message: "请上传手持照", trigger: "blur" }],


      },
      // 表单参数

      formData: {
        userId: '',
        realName: '',//姓名
        idCard: '',//卡号
        frontUrl: undefined,//正照
        backUrl: undefined,//反照
        country: '',//国家
        flag: 2,  //高级
        handelUrl: null, //手持
        cardType: 1  //类型

      }
    };
  },
  computed: {
    visible: {
      get() {
        return this.value;
      },
      set(val) { },
    },

  },

  methods: {
    /** 提交按钮 */
    async submitForm() {
      // 校验主表
      await this.$refs["formRef"].validate();
      console.log(this.formData, 'this.formData');
      addUploadKYC(this.formData)
        .then((res) => {
          if (res.code == 200) {
            this.$modal.msgSuccess(res.msg);
            this.$emit("getDataList");
            this.formData = {
              userId: '',
              realName: '',//姓名
              idCard: '',//卡号
              frontUrl: undefined,//正照
              backUrl: undefined,//反照
              country: '',//国家
              flag: 2,  //高级
              handelUrl: null, //手持
              cardType: 1  //类型
            }
          } else {
            this.$modal.msgError(res.msg);
          }
        })
        .finally(() => {
          this.cancel();
        });
    },
    // 取消按钮
    cancel() {
      this.$emit("input", false);
    },
  },
};
</script>
<style scoped>
.flex {
  display: flex;
}
</style>
