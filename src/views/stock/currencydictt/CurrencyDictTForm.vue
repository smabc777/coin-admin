<template>
    <div class="app-container">
        <!-- 对话框(添加 / 修改) -->
        <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="45%" v-dialogDrag append-to-body>
            <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="100px">
                <el-form-item label="字典标签" prop="dictLable">
                    <el-input v-model="formData.dictLable" placeholder="请输入字典标签" />
                </el-form-item>
                <el-form-item label="字典值" prop="dictValue">
                    <el-input v-model="formData.dictValue" placeholder="请输入字典值" />
                </el-form-item>
                <el-form-item label="字典顺序" prop="dictSort">
                    <el-input v-model="formData.dictSort" placeholder="请输入字典顺序" />
                </el-form-item>
                <!-- <el-form-item label="修改时间" prop="modifyAt">
                    <el-date-picker clearable v-model="formData.modifyAt" type="date" value-format="timestamp"
                        placeholder="选择修改时间" />
                </el-form-item> -->
                <!-- <el-form-item label="预留字段" prop="param">
                      <el-input v-model="formData.param" placeholder="请输入预留字段" />
                    </el-form-item>
                    <el-form-item label="预留数字" prop="number">
                      <el-input v-model="formData.number" placeholder="请输入预留数字" />
                    </el-form-item> -->
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm" :disabled="formLoading">确 定</el-button>
                <el-button @click="dialogVisible = false">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import * as CurrencyDictTApi from '@/api/currencydictt';
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';
import TreeSelect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
export default {
    name: "CurrencyDictTForm",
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
                dictLable: undefined,
                dictValue: undefined,
                dictSort: undefined,
                modifyAt: undefined,
                param: undefined,
                number: undefined,
            },
            // 表单校验
            formRules: {
                dictLable: [{ required: true, message: '字典标签不能为空', trigger: 'blur' }],
                dictValue: [{ required: true, message: '字典值不能为空', trigger: 'blur' }],
                dictSort: [{ required: true, message: '字典顺序不能为空', trigger: 'blur' }],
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
                    const res = await CurrencyDictTApi.getCurrencyDictT(id);
                    this.formData = res.data;
                    this.title = "修改币种字典";
                } finally {
                    this.formLoading = false;
                }
            }
            this.title = "新增币种字典";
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
                    await CurrencyDictTApi.updateCurrencyDictT(data);
                    this.$modal.msgSuccess("修改成功");
                    this.dialogVisible = false;
                    this.$emit('success');
                    return;
                }
                // 添加的提交
                await CurrencyDictTApi.createCurrencyDictT(data);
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
                dictLable: undefined,
                dictValue: undefined,
                dictSort: undefined,
                modifyAt: undefined,
                param: undefined,
                number: undefined,
            };
            this.resetForm("formRef");
        }
    }
};
</script>
