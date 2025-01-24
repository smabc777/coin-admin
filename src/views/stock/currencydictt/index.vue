<template>
  <div class="app-container">
    <!-- 搜索工作栏 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="字典标签" prop="dictLable">
        <el-input v-model="queryParams.dictLable" placeholder="请输入字典标签" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="字典值" prop="dictValue">
        <el-input v-model="queryParams.dictValue" placeholder="请输入字典值" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="字典顺序" prop="dictSort">
        <el-input v-model="queryParams.dictSort" placeholder="请输入字典顺序" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <!-- <el-form-item label="创建时间" prop="createTime">
                <el-date-picker v-model="queryParams.createTime" style="width: 240px" value-format="yyyy-MM-dd HH:mm:ss"
                    type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
                    :default-time="['00:00:00', '23:59:59']" />
            </el-form-item>
            <el-form-item label="修改时间" prop="modifyAt">
                <el-date-picker clearable v-model="queryParams.modifyAt" type="date" value-format="yyyy-MM-dd"
                    placeholder="选择修改时间" />
            </el-form-item> -->
      <!-- <el-form-item label="预留字段" prop="param">
        <el-input v-model="queryParams.param" placeholder="请输入预留字段" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item> -->
      <!-- <el-form-item label="预留数字" prop="number">
        <el-input v-model="queryParams.number" placeholder="请输入预留数字" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item> -->
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
        <el-button type="primary" plain icon="el-icon-plus" @click="openForm(undefined)"
          v-hasPermi="['stock:currency-dict-t:create']">新增</el-button>
      </el-form-item>
    </el-form>



    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="字典ID" align="center" prop="id" />
      <el-table-column label="字典标签" align="center" prop="dictLable" />
      <el-table-column label="字典值" align="center" prop="dictValue" />
      <el-table-column label="字典顺序" align="center" prop="dictSort" />
      <!-- <el-table-column label="创建时间" align="center" prop="createTime" width="180">
                <template v-slot="scope">
                    <span>{{ parseTime(scope.row.createTime) }}</span>
                </template>
</el-table-column>
<el-table-column label="修改时间" align="center" prop="modifyAt" width="180">
  <template v-slot="scope">
                    <span>{{ parseTime(scope.row.updateTime) }}</span>
                </template>
</el-table-column> -->
      <!-- <el-table-column label="预留字段" align="center" prop="param" /> -->
      <!-- <el-table-column label="预留数字" align="center" prop="number" /> -->
      <el-table-column width="180px" fixed="right" label="操作" align="center" class-name="small-padding fixed-width">
        <template v-slot="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="openForm(scope.row.id)"
            v-hasPermi="['stock:currency-dict-t:update']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['stock:currency-dict-t:delete']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页组件 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNo" :limit.sync="queryParams.pageSize"
      @pagination="getList" />
    <!-- 对话框(添加 / 修改) -->
    <CurrencyDictTForm ref="formRef" @success="getList" />
  </div>
</template>

<script>
import * as CurrencyDictTApi from '@/api/currencydictt';
import CurrencyDictTForm from './CurrencyDictTForm';

export default {
  name: "CurrencyDictT",
  components: {
    CurrencyDictTForm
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
      // 币种字典列表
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
        dictLable: null,
        dictValue: null,
        dictSort: null,
        createTime: [],
        modifyAt: null,
        param: null,
        number: null,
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
        const res = await CurrencyDictTApi.getCurrencyDictTPage(this.queryParams);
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
      await this.$modal.confirm('是否确认删除币种字典编号为"' + id + '"的数据项?')
      try {
        await CurrencyDictTApi.deleteCurrencyDictT(id);
        await this.getList();
        this.$modal.msgSuccess("删除成功");
      } catch { }
    },
    /** 导出按钮操作 */
    async handleExport() {
      await this.$modal.confirm('是否确认导出所有币种字典数据项?');
      try {
        this.exportLoading = true;
        const res = await CurrencyDictTApi.exportCurrencyDictTExcel(this.queryParams);
        this.$download.excel(res, '币种字典.xls');
      } catch {
      } finally {
        this.exportLoading = false;
      }
    },
  }
};
</script>
