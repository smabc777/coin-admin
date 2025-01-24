<template>
    <div class="app-container">
        <!-- 对话框(添加 / 修改) -->
        <el-dialog v-dialogDrag :title="dialogTitle" :visible.sync="dialogVisible" append-to-body width="45%">
            <el-form ref="formRef" v-loading="formLoading" :model="formData" :rules="formRules" label-width="100px">
                <el-form-item label="汇率类型" prop="currencyXchangeTitle">
                    <el-input v-model="formData.currencyXchangeTitle" placeholder="请输入汇率类型"/>
                </el-form-item>
                <el-form-item label="汇率" prop="currencyRate">
                    <el-input v-model="formData.currencyRate" placeholder="请输入汇率"/>
                </el-form-item>
                <el-form-item label="源货币" prop="currencySource">
                    <el-input v-model="formData.currencySource" placeholder="请输入源货币"/>
                </el-form-item>
                <el-form-item label="目标货币" prop="currencyTarget">
                    <el-input v-model="formData.currencyTarget" placeholder="请输入目标货币"/>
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
import * as CurrencyRateTApi from '@/api/stock/money/rate';
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';
import TreeSelect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
    name: "CurrencyRateTForm",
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
                currencyXchangeTitle: undefined,
                currencyRate: undefined,
                currencySource: undefined,
                currencyTarget: undefined,
            },
            // 表单校验
            formRules: {
                currencySource: [{required: true, message: '源货币不能为空', trigger: 'blur'}],
                currencyTarget: [{required: true, message: '目标货币不能为空', trigger: 'blur'}],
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
                    const res = await CurrencyRateTApi.getCurrencyRateT(id);
                    this.formData = res.data;
                    this.title = "修改汇率";
                } finally {
                    this.formLoading = false;
                }
            }
            this.title = "新增汇率";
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
                    await CurrencyRateTApi.updateCurrencyRateT(data);
                    this.$modal.msgSuccess("修改成功");
                    this.dialogVisible = false;
                    this.$emit('success');
                    return;
                }
                // 添加的提交
                await CurrencyRateTApi.createCurrencyRateT(data);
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
                currencyXchangeTitle: undefined,
                currencyRate: undefined,
                currencySource: undefined,
                currencyTarget: undefined,
            };
            this.resetForm("formRef");
        }
    }
};
</script>
