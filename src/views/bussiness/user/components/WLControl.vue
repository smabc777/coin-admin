<!-- 控输赢 -->

<template>
  <el-dialog title="包输包赢设置" :visible.sync="visible" width="60%" append-to-body @close="cancel">
    <el-form ref="form" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="订单标记">
        <el-radio-group v-model="form.buff">
          <el-radio :label="0">正常</el-radio>
          <el-radio :label="1">包赢</el-radio>
          <el-radio :label="2">包输</el-radio>
          <el-radio :label="3">输赢平权重概率（例如5;4;3 输的概率是5，
            赢得概率是4，平的概率是3）</el-radio>
        </el-radio-group>
      </el-form-item>
      <div v-show="form.buff == 0">
        <el-form-item label="包赢场次">
          <!-- <template slot="label">
          <span>场次</span>&nbsp;&nbsp;
          <el-tooltip
            effect="dark"
            placement="top-start"
            content="设置 0 代表连续包赢"
          >
            <i class="el-icon-info" />
          </el-tooltip>
        </template> -->
          <el-input v-model.number="form.winNum" type="number" :min="0">
            <template v-slot:append>次</template>
          </el-input>
        </el-form-item>

        <el-form-item label="包输场次">
          <!-- <template slot="label">
          <span>场次</span>&nbsp;&nbsp;
          <el-tooltip
            effect="dark"
            placement="top-start"
            content="设置 0 代表连续包输"
          >
            <i class="el-icon-info" />
          </el-tooltip>
        </template> -->
          <el-input v-model.number="form.loseNum" type="number" :min="0">
            <template v-slot:append>次</template>
          </el-input>
        </el-form-item>
      </div>

      <div v-show="form.buff == 3">
        <el-form-item label="输赢概率">
          <!-- <template slot="label">
          <span>场次</span>&nbsp;&nbsp;
          <el-tooltip
            effect="dark"
            placement="top-start"
            content="设置 0 代表连续包赢"
          >
            <i class="el-icon-info" />
          </el-tooltip>
        </template> -->
          <el-input v-model="form.winRate" type="string">
            <template v-slot:append></template>
          </el-input>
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
import { changeWin } from "@/api/bussiness/user.js";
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
          this.form = newVal;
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
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        buff: [{ required: true, message: "输赢不能为空", trigger: "blur" }],
      },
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
    submitForm() {
      let data = {
        userId: this.form.userId,
        buff: this.form.buff,
        winNum: 0,
        loseNum: 0,
      };
      if (this.form.buff == 0) {
        // 包赢场次
        data.winNum = this.form.winNum || 0;
        // 包输场次
        data.loseNum = this.form.loseNum || 0;
      }
      if (this.form.buff == 3) {
        data.winRate = this.form.winRate || '5;4;3';
      }
      changeWin(data)
        .then((res) => {
          if (res.code == 200) {
            this.$modal.msgSuccess(res.msg);
            this.$emit("getDataList");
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
