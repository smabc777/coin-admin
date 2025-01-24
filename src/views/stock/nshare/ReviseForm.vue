<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog :visible.sync="dialogVisible" width="45%" v-dialogDrag append-to-body>
      <el-form ref="formrev" :model="formData" :rules="formRules" v-loading="formLoading" label-width="120px">
        <el-form-item label="新股名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入新股名称" />
        </el-form-item>
        <el-form-item label="发行价格" prop="price">
          <el-input v-model="formData.price" placeholder="请输入发行价格" />
        </el-form-item>
        <el-form-item label="股票现价" prop="nowPrice">
          <el-input v-model="formData.nowPrice" placeholder="请输入股票Gid" />
        </el-form-item>
        <el-form-item label="配置日期" prop="newDay">
          <el-date-picker clearable v-model="formData.newDay" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
            format="yyyy-MM-dd HH:mm:ss" placeholder="选择配置日期" />
        </el-form-item>
        <el-form-item label="交易数量" prop="orderNum">
          <el-input v-model="formData.orderNum" placeholder="请输入交易数量" />
        </el-form-item>
        <el-form-item label="浮动计算比例" prop="rate">
          <el-input v-model="formData.rate" placeholder="请输入浮动计算比例例如：0.1" />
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
import * as SubscribeApi from "@/api/stock/stock/nshare/index";

import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
  name: "SubscribeForm",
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
        name: undefined,
        price: undefined,
        orderNumber: undefined,
        isShow: undefined,
        isLock: undefined,
        subscribeTime: undefined,
        subscriptionTime: undefined,
        newType: undefined,
        stockGid: undefined,
        listingDate: undefined,
        ipoPriceLow: undefined,
        ipoPriceHigh: undefined,
        minNumber: undefined,
        market: undefined,
        stockType: undefined,
        code: undefined,
        newDay: undefined,
        orderNum: 0,
        rate: undefined,
      },
      // 表单校验
      formRules: {
        name: [
          { required: true, message: "新股名称不能为空", trigger: "blur" },
        ],
        price: [
          { required: true, message: "发行价格不能为空", trigger: "blur" },
        ],
        orderNumber: [
          { required: true, message: "最大数量不能为空", trigger: "blur" },
        ],
        isShow: [
          {
            required: true,
            message: "状态 1是显示 0是隐藏不能为空",
            trigger: "blur",
          },
        ],
        isLock: [
          {
            required: true,
            message: "锁定状态 0锁定 1不锁定不能为空",
            trigger: "blur",
          },
        ],
        subscribeTime: [
          { required: true, message: "申购日期不能为空", trigger: "blur" },
        ],
        subscriptionTime: [
          { required: true, message: "认缴日期不能为空", trigger: "blur" },
        ],
        newType: [{ required: true, message: "不能为空", trigger: "change" }],
        listingDate: [
          { required: true, message: "上市日期不能为空", trigger: "change" },
        ],
        ipoPriceLow: [
          { required: true, message: "招股最低价不能为空", trigger: "change" },
        ],
        ipoPriceHigh: [
          { required: true, message: "招股最高价不能为空", trigger: "change" },
        ],
        minNumber: [
          {
            required: true,
            message: "最小申购数量不能为空",
            trigger: "change",
          },
        ],
        market: [
          { required: true, message: "市场不能为空", trigger: "change" },
        ],
        stockType: [
          { required: true, message: "股票类型不能为空", trigger: "change" },
        ],
        newDay: [{ required: true, message: "不能为空", trigger: "change" }],
        // orderNum: [{ required: true, message: '不能为空', trigger: 'change' }],
        rate: [{ required: true, message: "不能为空", trigger: "change" }],
      },

    };
  },
  mounted() {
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
          const res = await SubscribeApi.getSubscribe(id);
          const res2 = await SubscribeApi.getOrderNum({ id: id, type: 4 });
          this.formData = res.data;
          this.$set(this.formData, "orderNum", res2.data);

          this.formData.newType = this.formData.newType.toString();

          this.formData.isShow = this.formData.isShow.toString();

        } finally {
          this.formLoading = false;
        }
      }
    },
    /** 提交按钮 */
    async submitForm() {
      // 校验主表
      await this.$refs["formrev"].validate();
      this.formLoading = true;
      try {
        const data = this.formData;
        // 修改的提交
        if (data.id) {
          await SubscribeApi.updatePrice(data);
          this.$modal.msgSuccess("修改成功");
          this.dialogVisible = false;
          this.$emit("success");
          return;
        }
        // 添加的提交
        await SubscribeApi.createSubscribe(data);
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
        name: undefined,
        price: undefined,
        orderNumber: undefined,
        isShow: undefined,
        isLock: undefined,
        subscribeTime: undefined,
        subscriptionTime: undefined,
        newType: undefined,
        stockGid: undefined,
        market: undefined,
        stockType: undefined,
        code: undefined,
      };
      this.resetForm("formrev");
    },
  },
};
</script>
