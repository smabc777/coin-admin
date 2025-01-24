<template>
  <div class="content">
    <el-form ref="form" :model="form" label-width="120px" class="formContent">
      <el-form-item v-if="form.type != 'BANK'" label="充值地址" prop="address">
        <el-input v-model="form.address" />
      </el-form-item>
      <div v-if="form.type == 'BANK'">
        <!-- <el-form-item label="银行名称" prop="bankName">
          <el-input v-model="form.bankName" />
        </el-form-item>
        <el-form-item label="收款人名称" prop="bankUserName">
          <el-input v-model="form.bankUserName" />
        </el-form-item>
        <el-form-item label="分行" prop="bankBranch">
          <el-input v-model="form.bankBranch" />
        </el-form-item> -->

        <el-form-item label="银行名称">
          <el-input v-model="banklist.nome" />
        </el-form-item>
        <el-form-item label="Pix钥匙号">
          <el-input v-model="banklist.chavePix" />
        </el-form-item>
        <el-form-item label="银行名称">
          <el-input v-model="banklist.bankName" />
        </el-form-item>
        <el-form-item label="个人税号（CFP）">
          <el-input v-model="banklist.cpf" />
        </el-form-item>

      </div>
      <el-form-item label="单号" prop="serialId">
        <el-input v-model="form.serialId" />
      </el-form-item>
      <el-form-item label="充值金额" prop="amount">
        <el-input v-model="form.amount" />
      </el-form-item>
      <el-form-item label="实际充值金额" prop="realAmount">
        <el-input v-model="form.realAmount" />
      </el-form-item>
      <!-- <el-form-item label="更新时间" prop="params.date">
        <el-input v-model="form.params.date" />
      </el-form-item> -->
      <el-form-item label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" />
      </el-form-item>
      <!-- <el-form-item label="充值说明" prop="rechargeRemark">
        <el-input v-model="form.rechargeRemark" />
      </el-form-item> -->
    </el-form>
    <div class="right" @click="goBack">
      <el-button type="primary">关闭</el-button>
    </div>
  </div>
</template>

<script>
import {

  getbank
} from "@/api/system/withdraw";
import { getRecharge } from "@/api/system/recharge";
export default {
  name: "Recharge",
  data() {
    return {
      id: "",
      form: {},
      banklist: {}
    };
  },
  mounted() {
    if (this.$route.query.type == 'BANK') {
      getbank(this.$route.query.uuid).then((res) => {
        if (res.code == 200) {
          this.banklist = res.data[0]
        }
      })
      getRecharge(this.$route.query.id).then((res) => {
        this.form = res.data;
      });
    } else {
      getRecharge(this.$route.query.id).then((res) => {
        this.form = res.data;
      });
    }

  },
  methods: {
    goBack() {
      this.$router.push("/deposit/rechargelist");
    },
  },
};
</script>

<style scoped lang="scss">
.content {
  margin: 100px auto;
  width: 800px;

  .formContent {
    width: 800px;
    display: flex;
    flex-direction: column;
  }

  .right {
    text-align: right;
  }
}
</style>
