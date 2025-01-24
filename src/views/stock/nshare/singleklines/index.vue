<template>
  <div class="app-container">
    <!-- 搜索工作栏 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="新股id" prop="newId">
        <el-input v-model="queryParams.newId" placeholder="请输入新股id" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="新股现价" prop="newPrice">
        <el-input v-model="queryParams.newPrice" placeholder="请输入新股现价" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="最高价" prop="newHigh">
        <el-input v-model="queryParams.newHigh" placeholder="请输入最高价" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="最低价" prop="newLow">
        <el-input v-model="queryParams.newLow" placeholder="请输入最低价" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="开盘价" prop="newOpen">
        <el-input v-model="queryParams.newOpen" placeholder="请输入开盘价" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="收盘价" prop="newClose">
        <el-input v-model="queryParams.newClose" placeholder="请输入收盘价" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="股票类型" prop="stockType">
        <el-select v-model="queryParams.stockType" placeholder="请选择股票类型" clearable size="small">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="股票gid" prop="stockGid">
        <el-input v-model="queryParams.stockGid" placeholder="请输入股票gid" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="成交量" prop="newBusinessVolume">
        <el-input v-model="queryParams.newBusinessVolume" placeholder="请输入成交量" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="交易总额" prop="newBusinessAmount">
        <el-input v-model="queryParams.newBusinessAmount" placeholder="请输入交易总额" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="涨跌价格" prop="newMaPrice">
        <el-input v-model="queryParams.newMaPrice" placeholder="请输入涨跌价格" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="涨跌额度" prop="newMaRate">
        <el-input v-model="queryParams.newMaRate" placeholder="请输入涨跌额度" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="股票状态锁定" prop="isLock">
        <el-select v-model="queryParams.isLock" placeholder="股票状态锁定" clearable size="small">
                    <el-option label="禁用" value="0" />
                    <el-option label="正常" value="1" />
        </el-select>
        <!-- <el-input v-model="queryParams.isLock" placeholder="请输入股票状态锁定（0禁用 、1正常）" clearable @keyup.enter.native="handleQuery"/> -->

      </el-form-item>
      <el-form-item label="显示状态" prop="isShow">
        <el-select v-model="queryParams.isShow" placeholder="请输入显示状态" clearable size="small">
                    <el-option label="隐藏" value="0" />
                    <el-option label="显示" value="1" />
        </el-select>
        <!-- <el-input v-model="queryParams.isShow" placeholder="请输入显示状态（0隐藏，1显示）" clearable @keyup.enter.native="handleQuery"/> -->
      </el-form-item>
      <el-form-item label="日期时间" prop="newDay">
        <el-input v-model="queryParams.newDay" placeholder="请输入日期时间" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="时间" prop="newTime">
        <el-date-picker v-model="queryParams.newTime" style="width: 240px" value-format="yyyy-MM-dd HH:mm:ss" type="daterange"
        range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" :default-time="['00:00:00', '23:59:59']" />
      </el-form-item>
      <el-form-item label="涨幅比例" prop="increaseRatio">
        <el-input v-model="queryParams.increaseRatio" placeholder="请输入涨幅比例" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker v-model="queryParams.createTime" style="width: 240px" value-format="yyyy-MM-dd HH:mm:ss" type="daterange"
                        range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" :default-time="['00:00:00', '23:59:59']" />
      </el-form-item>
      <el-form-item label="市场" prop="market">
        <el-input v-model="queryParams.market" placeholder="请输入市场" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作工具栏 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="openForm(undefined)"
        v-hasPermi="['stock:single-klines:create']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport" :loading="exportLoading"
        v-hasPermi="['stock:single-klines:export']">导出</el-button>
      </el-col>
              <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

      <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="新股id" align="center" prop="newId" />
      <el-table-column label="新股现价" align="center" prop="newPrice" />
      <el-table-column label="最高价" align="center" prop="newHigh" />
      <el-table-column label="最低价" align="center" prop="newLow" />
      <el-table-column label="开盘价" align="center" prop="newOpen" />
      <el-table-column label="收盘价" align="center" prop="newClose" />
      <el-table-column label="成交量" align="center" prop="newBusinessVolume" />
      <el-table-column label="交易总额" align="center" prop="newBusinessAmount" />
      <el-table-column label="涨跌价格" align="center" prop="newMaPrice" />
      <el-table-column label="涨跌额度" align="center" prop="newMaRate" />
      <!-- <el-table-column label="股票状态锁定（0禁用 、1正常）" align="center" prop="isLock" /> -->
      <el-table-column label="股票状态锁定" align="center" prop="isLock" width="100">
        <template v-slot="scope">
          <span v-if="scope.row.isLock == 0">禁用 </span>
          <span v-if="scope.row.isLock == 1">正常</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="显示状态（0隐藏，1显示）" align="center" prop="isShow" /> -->
      <el-table-column label="显示状态" align="center" prop="isShow" width="100">
        <template v-slot="scope">
          <span v-if="scope.row.isShow == 0">隐藏</span>
          <span v-if="scope.row.isShow == 1">显示</span>
        </template>
      </el-table-column>
      <el-table-column label="日期时间" align="center" prop="newDay" />
      <el-table-column label="时间" align="center" prop="newTime" />
      <el-table-column label="涨幅比例" align="center" prop="increaseRatio" />
      <el-table-column label="创建时间" align="center" prop="createTime" width="100">
        <template v-slot="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template v-slot="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="openForm(scope.row.id)"
                    v-hasPermi="['stock:single-klines:update']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                    v-hasPermi="['stock:single-klines:delete']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页组件 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNo" :limit.sync="queryParams.pageSize"
                @pagination="getList"/>
    <!-- 对话框(添加 / 修改) -->
    <SingleKlinesForm ref="formRef" @success="getList" />
    </div>
</template>

<script>
  import * as SingleKlinesApi from '@/api/stock/stock/singleklines';
  import SingleKlinesForm from './SingleKlinesForm';
  import ImageUpload from '@/components/ImageUpload';
  import FileUpload from '@/components/FileUpload';
  import Editor from '@/components/Editor';
export default {
  name: "SingleKlines",
  components: {
          SingleKlinesForm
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
      // 新股K线数据列表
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
        newId: null,
        newPrice: null,
        newHigh: null,
        newLow: null,
        newOpen: null,
        newClose: null,
        stockType: null,
        stockGid: null,
        newBusinessVolume: null,
        newBusinessAmount: null,
        newMaPrice: null,
        newMaRate: null,
        isLock: null,
        isShow: null,
        newDay: null,
        newTime: [],
        increaseRatio: null,
        createTime: [],
        market: null,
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
              const res = await SingleKlinesApi.getSingleKlinesPage(this.queryParams);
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
      await this.$modal.confirm('是否确认删除新股K线数据编号为"' + id + '"的数据项?')
      try {
       await SingleKlinesApi.deleteSingleKlines(id);
       await this.getList();
       this.$modal.msgSuccess("删除成功");
      } catch {}
    },
    /** 导出按钮操作 */
    async handleExport() {
      await this.$modal.confirm('是否确认导出所有新股K线数据数据项?');
      try {
        this.exportLoading = true;
        const res = await SingleKlinesApi.exportSingleKlinesExcel(this.queryParams);
        this.$download.excel(res, '新股K线数据.xls');
      } catch {
      } finally {
        this.exportLoading = false;
      }
    },
              }
};
</script>