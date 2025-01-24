<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="40%" v-dialogDrag append-to-body>
      <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="120px">
        <el-form-item label="新股名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入新股名称" />
        </el-form-item>
        <el-form-item label="类型" prop="newType">
          <el-select v-model="formData.newType" placeholder="请选择类型" clearable size="small">
            <el-option label="新股申购" value="1" />
            <el-option label="线下配售" value="2" />
            <el-option label="顶额配售" value="3" />
            <el-option label="IPO多配" value="4" />
          </el-select>
        </el-form-item>
        <el-form-item label="股票Gid" prop="stockGid">
          <el-input v-model="formData.stockGid" placeholder="请输入股票Gid" />
        </el-form-item>

        <el-form-item label="发行价格" prop="price">
          <el-input :disabled="isid == '' ? false : true" v-model="formData.price" placeholder="请输入发行价格" />
        </el-form-item>
        <el-form-item label="最小申购数量" prop="minNumber">
          <el-input v-model="formData.minNumber" placeholder="请输入最小申购数量" />
        </el-form-item>
        <el-form-item label="最大申购数量" prop="orderNumber">
          <el-input v-model="formData.orderNumber" placeholder="请输入最大数量" />
        </el-form-item>
        <el-form-item label="状态" prop="isShow">
          <!-- <el-input v-model="formData.isShow" placeholder="请输入状态 1是显示 0是隐藏" /> -->
          <el-select v-model="formData.isShow" placeholder="请选择状态">
            <el-option label="显示" value="1">
            </el-option>
            <el-option label="隐藏" value="0">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="市场" prop="market">
          <el-select v-model="formData.market" placeholder="请选择市场">
            <el-option label="BMFBOVESPA(巴西)" value="BMFBOVESPA">
            </el-option>
            <el-option label="NASDAQ(美国)" value="NASDAQ">
            </el-option>
            <el-option label="NYSE(美国)" value="NYSE">
            </el-option>
            <el-option label="AMEX(美国)" value="AMEX">
            </el-option>
            <el-option label="All(美国)" value="NULL">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="股票类型" prop="stockType">
          <el-select v-model="formData.stockType" clearable placeholder="请选择股票类型类型">
            <el-option label="巴西股" value="BR"> </el-option>
            <el-option label="美股" value="US"> </el-option>



          </el-select>
        </el-form-item>
        <!-- <el-form-item label="招股最低价" prop="ipoPriceLow">
          <el-input v-model="formData.ipoPriceLow" placeholder="请输入招股最低价" />
        </el-form-item>
        <el-form-item label="招股最高价" prop="ipoPriceHigh">
          <el-input v-model="formData.ipoPriceHigh" placeholder="请输入招股最高价" />
        </el-form-item> -->

        <el-form-item label="申购代码" prop="code">
          <el-input v-model="formData.code" placeholder="请输入申购代码" />
        </el-form-item>
        <el-form-item style="white-space: nowrap" label="转持仓是否锁仓" prop="newType">
          <el-select v-model="formData.positionIsLock" placeholder="请选择" clearable size="small">
            <el-option label="是" :value="true" />
            <el-option label="否" :value="false" />
          </el-select>
        </el-form-item>
        <el-form-item label="锁定状态" prop="isLock">
          <el-select v-model="formData.isLock" placeholder="锁定状态" clearable size="small">
            <el-option label="锁定" :value="0" />
            <el-option label="不锁定" :value="1" />
          </el-select>
        </el-form-item>
        <el-form-item label="申购开始日期" prop="subscribeTimeBegin">
          <el-date-picker clearable v-model="formData.subscribeTimeBegin" type="datetime"
            value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss" placeholder="选择开始日期" />
        </el-form-item>
        <el-form-item label="申购结束日期" prop="subscribeTime">
          <el-date-picker clearable v-model="formData.subscribeTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
            format="yyyy-MM-dd HH:mm:ss" placeholder="选择结束日期" />
        </el-form-item>
        <el-form-item label="认缴日期" prop="subscriptionTime">
          <el-date-picker clearable v-model="formData.subscriptionTime" type="datetime"
            value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss" placeholder="选择认缴日期" />
        </el-form-item>
        <!-- <el-form-item label="类型" prop="newType">
                    <el-select v-model="formData.newType" placeholder="请选择类型">
                        <el-option v-for="item in newTypeList" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item> -->

        <el-form-item label="上市日期" prop="listingDate">
          <el-date-picker clearable v-model="formData.listingDate" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
            format="yyyy-MM-dd HH:mm:ss" placeholder="请输入上市日期" />
          <!-- <el-input v-model="formData.listingDate" placeholder="请输入上市日期" /> -->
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
        subscribeTimeBegin: undefined,
        positionIsLock: false,
      },
      // 表单校验
      formRules: {
        positionIsLock: [
          { required: true, message: "请选择", trigger: "blur" },
        ],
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
        subscribeTimeBegin: [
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
        code: [
          { required: true, message: "申购代码不能为空", trigger: "change" },
        ],
      },
      // 数据字典
      isid: "",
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
        this.isid = id;
        try {
          const res = await SubscribeApi.getSubscribe(id);
          this.formData = res.data;
          this.formData.newType = this.formData.newType.toString();
          this.formData.isShow = this.formData.isShow.toString();
          this.title = "修改新股";
        } finally {
          this.formLoading = false;
        }
      } else {
        this.isid = "";
      }
      this.title = "新增新股";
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
          await SubscribeApi.updateSubscribe(data);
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
      this.resetForm("formRef");
    },
  },
};
</script>
