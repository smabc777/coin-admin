<template>
    <div class="app-container">
        <!-- 搜索工作栏 -->
        <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
            label-width="68px">
            <el-form-item label="股票名称" prop="stockName">
                <el-input v-model="queryParams.stockName" placeholder="请输入股票名称" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="股票代码" prop="stockCode">
                <el-input v-model="queryParams.stockCode" placeholder="请输入股票代码" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <!-- <el-form-item label="股票类型" prop="stockType">
        <el-select v-model="queryParams.stockType" placeholder="请选择股票类型" clearable size="small">
          <el-option label="请选择字典生成" value="" />
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item> -->
            <el-form-item label="股票gid" prop="stockGid">
                <el-input v-model="queryParams.stockGid" placeholder="请输入股票gid" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="市场" prop="stockPlate">
                <el-input v-model="queryParams.stockPlate" placeholder="请输入市场" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="状态锁定" prop="isLock">
                <el-select v-model="queryParams.isLock" placeholder="请选择股票状态锁定（0正常 、1禁用）" clearable size="small">
                    <el-option label="正常" value="0" />
                    <el-option label="禁用" value="1" />
                </el-select>
                <!-- <el-input v-model="queryParams.isLock" placeholder="请输入股票状态锁定（0正常 、1禁用）" clearable @keyup.enter.native="handleQuery"/> -->
            </el-form-item>
            <el-form-item label="显示" prop="isShow">
                <el-select v-model="queryParams.isShow" placeholder="请选择股票显示状态" clearable size="small">
                    <el-option label="显示" value="0" />
                    <el-option label="隐藏" value="1" />
                </el-select>
                <!-- <el-input v-model="queryParams.isShow" placeholder="请输入显示" clearable @keyup.enter.native="handleQuery"/> -->
            </el-form-item>
            <el-form-item label="创建时间" prop="cerateTime">
                <el-date-picker v-model="queryParams.cerateTime" style="width: 240px" value-format="yyyy-MM-dd HH:mm:ss"
                    type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
                    :default-time="['00:00:00', '23:59:59']" />
            </el-form-item>
            <el-form-item>
                <el-button type="primary" plain icon="el-icon-plus" @click="openForm(undefined)"
                    v-hasPermi="['stock:vip:create']">新增</el-button>
                <el-button type="warning" plain icon="el-icon-download" @click="handleExport" :loading="exportLoading"
                    v-hasPermi="['stock:vip:export']">导出</el-button>
                <el-button type="primary" icon="el-icon-search" @click="handleQuery">搜索</el-button>
                <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
                <!-- <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar> -->
            </el-form-item>
        </el-form>

        <!-- 操作工具栏 -->


        <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
            <el-table-column label="id" align="center" prop="id" />
            <el-table-column label="股票名称" align="center" prop="stockName" />
            <el-table-column label="股票代码" align="center" prop="stockCode" />
            <el-table-column label="股票类型" align="center" prop="stockType">

                <template v-slot='scope'>
                    <div>
                        <a-tag color='orange'>
                            {{ scope.row.stockType == 'sz' ? '深股' : scope.row.stockType == 'sh' ? '沪股' :
            scope.row.stockType
                ==
                'hk' ? '港股' : scope.row.stockType == 'us' ? '美股' : scope.row.stockType == 'JP' ? '日股' :
                    scope.row.stockType == 'kr' ? '韩股' : '京股'
                            }}
                        </a-tag>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="股票gid" align="center" prop="stockGid" />
            <el-table-column label="市场" align="center" prop="market" />
            <!-- <el-table-column label="股票状态锁定（0正常 、1禁用）" align="center" prop="isLock" /> -->
            <el-table-column width="140px" label="股票状态锁定" align="center" prop="isLock">

                <template v-slot="scope">
                    <span v-if="scope.row.isLock == 0">正常</span>
                    <span v-if="scope.row.isLock == 1">禁用</span>
                </template>
            </el-table-column>
            <!-- <el-table-column label="显示" align="center" prop="isShow" /> -->
            <el-table-column label="显示" align="center" prop="isShow" width="80">

                <template v-slot="scope">
                    <span v-if="scope.row.isShow == 0">显示</span>
                    <span v-if="scope.row.isShow == 1">隐藏</span>
                </template>
            </el-table-column>
            <el-table-column label="创建时间" align="center" prop="createTime" width="180">

                <template v-slot="scope">
                    <span>{{ parseTime(scope.row.createTime) }}</span>
                </template>
            </el-table-column>
            <el-table-column width="180px" fixed="right" label="操作" align="center"
                class-name="small-padding fixed-width">

                <template v-slot="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="openForm(scope.row.id)"
                        v-hasPermi="['stock:vip:update']">修改</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                        v-hasPermi="['stock:vip:delete']">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNo" :limit.sync="queryParams.pageSize"
            @pagination="getList" />
        <!-- 对话框(添加 / 修改) -->
        <VipForm ref="formRef" @success="getList" />
    </div>
</template>

<script>
import * as VipApi from '@/api/stockvip';
import VipForm from './VipForm';
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';
export default {
    name: "Vip",
    components: {
        VipForm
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
            // vip股票信息列表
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
                stockGid: null,
                stockPlate: null,
                isLock: null,
                isShow: null,
                cerateTime: [],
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
                const res = await VipApi.getVipPage(this.queryParams);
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
            await this.$modal.confirm('是否确认删除vip股票信息编号为"' + id + '"的数据项?')
            try {
                await VipApi.deleteVip(id);
                await this.getList();
                this.$modal.msgSuccess("删除成功");
            } catch { }
        },
        /** 导出按钮操作 */
        async handleExport() {
            await this.$modal.confirm('是否确认导出所有vip股票信息数据项?');
            try {
                this.exportLoading = true;
                const res = await VipApi.exportVipExcel(this.queryParams);
                this.$download.excel(res, 'vip股票信息.xls');
            } catch {
            } finally {
                this.exportLoading = false;
            }
        },
    }
};
</script>
