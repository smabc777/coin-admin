<template>
    <div class="app-container">
        <!-- 搜索工作栏 -->
        <el-form v-show="showSearch" ref="queryForm" :inline="true" :model="queryParams" label-width="68px"
                 size="small">
            <el-form-item label="股票名称" prop="stockName">
                <el-input v-model="queryParams.stockName" clearable placeholder="请输入股票名称"
                          @keyup.enter.native="handleQuery"/>
            </el-form-item>
            <el-form-item label="股票代码" prop="stockCode">
                <el-input v-model="queryParams.stockCode" clearable placeholder="请输入股票代码"
                          @keyup.enter.native="handleQuery"/>
            </el-form-item>
            <el-form-item label="类型" prop="stockType">
                <el-select v-model="queryParams.stockType" clearable placeholder="请选择类型" size="small">
                    <el-option label="请选择字典生成" value=""/>
                </el-select>
            </el-form-item>
            <el-form-item label="锁定状态 0锁定 1不锁定" prop="isLock">
                <el-input v-model="queryParams.isLock" clearable placeholder="请输入锁定状态 0锁定 1不锁定"
                          @keyup.enter.native="handleQuery"/>
            </el-form-item>
            <el-form-item label="状态 1是显示 0是隐藏" prop="isShow">
                <el-input v-model="queryParams.isShow" clearable placeholder="请输入状态 1是显示 0是隐藏"
                          @keyup.enter.native="handleQuery"/>
            </el-form-item>
            <el-form-item>
                <el-button icon="el-icon-search" type="primary" @click="handleQuery">搜索</el-button>
                <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>

        <!-- 操作工具栏 -->
        <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
                <el-button v-hasPermi="['stock:dz:create']" icon="el-icon-plus" plain size="mini" type="primary"
                           @click="openForm(undefined)">新增
                </el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button v-hasPermi="['stock:dz:export']" :loading="exportLoading" icon="el-icon-download" plain size="mini"
                           type="warning"
                           @click="handleExport">导出
                </el-button>
            </el-col>
            <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>

        <el-table v-loading="loading" :data="list" :show-overflow-tooltip="true" :stripe="true">
            <el-table-column align="center" label="主键id" prop="id"/>
            <el-table-column align="center" label="股票名称" prop="stockName"/>
            <el-table-column align="center" label="股票代码" prop="stockCode"/>
            <el-table-column align="center" label="类型" prop="stockType"/>
            <el-table-column align="center" label="锁定状态 0锁定 1不锁定" prop="isLock"/>
            <el-table-column align="center" label="状态 1是显示 0是隐藏" prop="isShow"/>
            <el-table-column align="center" label="最小购买数量" prop="stockNum"/>
            <el-table-column align="center" label="交易密钥" prop="password"/>
            <el-table-column align="center" label="开始时间" prop="startTime" width="180">
                <template v-slot="scope">
                    <span>{{ parseTime(scope.row.startTime) }}</span>
                </template>
            </el-table-column>
            <el-table-column align="center" label="结束时间" prop="endTime" width="180">
                <template v-slot="scope">
                    <span>{{ parseTime(scope.row.endTime) }}</span>
                </template>
            </el-table-column>
            <el-table-column align="center" label="折扣" prop="discount"/>
            <el-table-column align="center" class-name="small-padding fixed-width" label="操作">
                <template v-slot="scope">
                    <el-button v-hasPermi="['stock:dz:update']" icon="el-icon-edit" size="mini" type="text"
                               @click="openForm(scope.row.id)">修改
                    </el-button>
                    <el-button v-hasPermi="['stock:dz:delete']" icon="el-icon-delete" size="mini" type="text"
                               @click="handleDelete(scope.row)">删除
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <pagination v-show="total > 0" :limit.sync="queryParams.pageSize" :page.sync="queryParams.pageNo" :total="total"
                    @pagination="getList"/>
        <!-- 对话框(添加 / 修改) -->
        <DzForm ref="formRef" @success="getList"/>
    </div>
</template>

<script>
import * as DzApi from '@/api/stock/stock/bulk';
import DzForm from './';
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';

export default {
    name: "Dz",
    components: {
        DzForm
    },
    data() {
        return {
            // 遮罩层
            loading: true,
            // 导出遮罩层
            exportLoading: false,
            // 显示搜索条件
            showSearch: true,
            // 总条数
            total: 0,
            // 大宗交易列表
            list: [],
            // 是否展开，默认全部展开
            isExpandAll: true,
            // 重新渲染表格状态
            refreshTable: true,
            // 选中行
            currentRow: {},
            // 查询参数
            queryParams: {
                pageNo: 1,
                pageSize: 10,
                stockName: null,
                stockCode: null,
                stockType: null,
                isLock: null,
                isShow: null,
            },
        };
    },
    created() {
        this.getList();
    },
    methods: {
        /** 查询列表 */
        async getList() {
            try {
                this.loading = true;
                const res = await DzApi.getDzPage(this.queryParams);
                this.list = res.data.list;
                this.total = res.data.total;
            } finally {
                this.loading = false;
            }
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNo = 1;
            this.getList();
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.resetForm("queryForm");
            this.handleQuery();
        },
        /** 添加/修改操作 */
        openForm(id) {
            this.$refs["formRef"].open(id);
        },
        /** 删除按钮操作 */
        async handleDelete(row) {
            const id = row.id;
            await this.$modal.confirm('是否确认删除大宗交易编号为"' + id + '"的数据项?')
            try {
                await DzApi.deleteDz(id);
                await this.getList();
                this.$modal.msgSuccess("删除成功");
            } catch {
            }
        },
        /** 导出按钮操作 */
        async handleExport() {
            await this.$modal.confirm('是否确认导出所有大宗交易数据项?');
            try {
                this.exportLoading = true;
                const res = await DzApi.exportDzExcel(this.queryParams);
                this.$download.excel(res, '大宗交易.xls');
            } catch {
            } finally {
                this.exportLoading = false;
            }
        },
    }
};
</script>
