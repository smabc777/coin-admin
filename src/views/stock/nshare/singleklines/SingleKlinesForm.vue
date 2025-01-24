<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="45%" v-dialogDrag append-to-body>
      <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="100px">
                    <el-form-item label="新股id" prop="newId">
                      <el-input v-model="formData.newId" placeholder="请输入新股id" />
                    </el-form-item>
                    <el-form-item label="新股现价" prop="newPrice">
                      <el-input v-model="formData.newPrice" placeholder="请输入新股现价" />
                    </el-form-item>
                    <el-form-item label="最高价" prop="newHigh">
                      <el-input v-model="formData.newHigh" placeholder="请输入最高价" />
                    </el-form-item>
                    <el-form-item label="最低价" prop="newLow">
                      <el-input v-model="formData.newLow" placeholder="请输入最低价" />
                    </el-form-item>
                    <el-form-item label="开盘价" prop="newOpen">
                      <el-input v-model="formData.newOpen" placeholder="请输入开盘价" />
                    </el-form-item>
                    <el-form-item label="收盘价" prop="newClose">
                      <el-input v-model="formData.newClose" placeholder="请输入收盘价" />
                    </el-form-item>
                    <el-form-item label="股票类型" prop="stockType">
                      <el-select v-model="formData.stockType" placeholder="请选择股票类型">
                            <el-option label="请选择字典生成" value="" />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="股票gid" prop="stockGid">
                      <el-input v-model="formData.stockGid" placeholder="请输入股票gid" />
                    </el-form-item>
                    <el-form-item label="成交量" prop="newBusinessVolume">
                      <el-input v-model="formData.newBusinessVolume" placeholder="请输入成交量" />
                    </el-form-item>
                    <el-form-item label="交易总额" prop="newBusinessAmount">
                      <el-input v-model="formData.newBusinessAmount" placeholder="请输入交易总额" />
                    </el-form-item>
                    <el-form-item label="涨跌价格" prop="newMaPrice">
                      <el-input v-model="formData.newMaPrice" placeholder="请输入涨跌价格" />
                    </el-form-item>
                    <el-form-item label="涨跌额度" prop="newMaRate">
                      <el-input v-model="formData.newMaRate" placeholder="请输入涨跌额度" />
                    </el-form-item>
                    <el-form-item label="股票状态锁定（0禁用 、1正常）" prop="isLock">
                      <el-input v-model="formData.isLock" placeholder="请输入股票状态锁定（0禁用 、1正常）" />
                    </el-form-item>
                    <el-form-item label="显示状态（0隐藏，1显示）" prop="isShow">
                      <el-input v-model="formData.isShow" placeholder="请输入显示状态（0隐藏，1显示）" />
                    </el-form-item>
                    <el-form-item label="日期时间" prop="newDay">
                      <el-input v-model="formData.newDay" placeholder="请输入日期时间" />
                    </el-form-item>
                    <el-form-item label="时间" prop="newTime">
                      <el-date-picker clearable v-model="formData.newTime" type="date" value-format="timestamp" placeholder="选择时间" />
                    </el-form-item>
                    <el-form-item label="涨幅比例" prop="increaseRatio">
                      <el-input v-model="formData.increaseRatio" placeholder="请输入涨幅比例" />
                    </el-form-item>
                    <el-form-item label="市场" prop="market">
                      <el-input v-model="formData.market" placeholder="请输入市场" />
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
    import * as SingleKlinesApi from '@/api/stock/stock/singleklines';
  import ImageUpload from '@/components/ImageUpload';
  import FileUpload from '@/components/FileUpload';
  import Editor from '@/components/Editor';
  import TreeSelect from "@riophae/vue-treeselect";
  import "@riophae/vue-treeselect/dist/vue-treeselect.css";
      export default {
    name: "SingleKlinesForm",
    components: {
                    },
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
                            newId: undefined,
                            newPrice: undefined,
                            newHigh: undefined,
                            newLow: undefined,
                            newOpen: undefined,
                            newClose: undefined,
                            stockType: undefined,
                            stockGid: undefined,
                            newBusinessVolume: undefined,
                            newBusinessAmount: undefined,
                            newMaPrice: undefined,
                            newMaRate: undefined,
                            isLock: undefined,
                            isShow: undefined,
                            newDay: undefined,
                            newTime: undefined,
                            increaseRatio: undefined,
                            market: undefined,
        },
        // 表单校验
        formRules: {
                        newId: [{ required: true, message: '新股id不能为空', trigger: 'blur' }],
                        newPrice: [{ required: true, message: '新股现价不能为空', trigger: 'blur' }],
                        isLock: [{ required: true, message: '股票状态锁定（0禁用 、1正常）不能为空', trigger: 'blur' }],
                        isShow: [{ required: true, message: '显示状态（0隐藏，1显示）不能为空', trigger: 'blur' }],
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
            const res = await SingleKlinesApi.getSingleKlines(id);
            this.formData = res.data;
            this.title = "修改新股K线数据";
          } finally {
            this.formLoading = false;
          }
        }
        this.title = "新增新股K线数据";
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
            await SingleKlinesApi.updateSingleKlines(data);
            this.$modal.msgSuccess("修改成功");
            this.dialogVisible = false;
            this.$emit('success');
            return;
          }
          // 添加的提交
          await SingleKlinesApi.createSingleKlines(data);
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
                            newId: undefined,
                            newPrice: undefined,
                            newHigh: undefined,
                            newLow: undefined,
                            newOpen: undefined,
                            newClose: undefined,
                            stockType: undefined,
                            stockGid: undefined,
                            newBusinessVolume: undefined,
                            newBusinessAmount: undefined,
                            newMaPrice: undefined,
                            newMaRate: undefined,
                            isLock: undefined,
                            isShow: undefined,
                            newDay: undefined,
                            newTime: undefined,
                            increaseRatio: undefined,
                            market: undefined,
        };
        this.resetForm("formRef");
      }
    }
  };
</script>