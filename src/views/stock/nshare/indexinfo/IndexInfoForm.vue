<template>
    <div class="app-container">
        <!-- 对话框(添加 / 修改) -->
        <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="45%" v-dialogDrag append-to-body>
            <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="100px">
                <el-form-item label="名称" prop="name">
                    <el-input v-model="formData.name" placeholder="请输入名称"/>
                </el-form-item>
                <el-form-item label="市场" prop="market">
                    <el-input v-model="formData.market" placeholder="请输入市场"/>
                </el-form-item>
                <el-form-item label="现价" prop="nowPrice">
                    <el-input v-model="formData.nowPrice" placeholder="请输入现价"/>
                </el-form-item>
                <el-form-item label="涨幅比例" prop="increaseRate">
                    <el-input v-model="formData.increaseRate" placeholder="请输入涨幅比例"/>
                </el-form-item>
                <el-form-item label="涨幅" prop="increase">
                    <el-input v-model="formData.increase" placeholder="请输入涨幅"/>
                </el-form-item>
                <el-form-item label="是否启用" prop="enabled">
                    <el-input v-model="formData.enabled" placeholder="请输入启用，0 不启用，1启用"/>
                </el-form-item>
                <el-form-item label="排序值" prop="sort">
                    <el-input v-model="formData.sort" placeholder="请输入排序值"/>
                </el-form-item>
                <!-- <el-form-item label="类型" prop="type">
                  <el-select v-model="formData.type" placeholder="请选择类型">
                        <el-option label="请选择字典生成" value="" />
                  </el-select>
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
import * as IndexInfoApi from '@/api/stock/stock/indexinfo/index';
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
    name: "IndexInfoForm",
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
                name: undefined,
                id: undefined,
                market: undefined,
                nowPrice: undefined,
                increaseRate: undefined,
                increase: undefined,
                enabled: undefined,
                sort: undefined,
                // type: undefined,
            },
            // 表单校验
            formRules: {},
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
                    const res = await IndexInfoApi.getIndexInfo(id);
                    this.formData = res.data;
                    this.title = "修改数据库保存的指数信息";
                } finally {
                    this.formLoading = false;
                }
            }
            this.title = "新增数据库保存的指数信息";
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
                    await IndexInfoApi.updateIndexInfo(data);
                    this.$modal.msgSuccess("修改成功");
                    this.dialogVisible = false;
                    this.$emit('success');
                    return;
                }
                // 添加的提交
                await IndexInfoApi.createIndexInfo(data);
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
                market: undefined,
                nowPrice: undefined,
                increaseRate: undefined,
                increase: undefined,
                type: undefined,
                enabled: undefined,
                sort: undefined,
            };
            this.resetForm("formRef");
        }
    }
};
</script>
