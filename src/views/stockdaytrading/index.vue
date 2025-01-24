<template>
  <div class="app-container">
    <!-- 搜索工作栏 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="90px">
      <el-form-item label="用户ID" prop="userId">
        <el-input v-model="queryParams.userId" placeholder="请输入用户id" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="用户昵称" prop="nickName">
        <el-input v-model="queryParams.nickName" placeholder="请输入昵称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="用户手机号" prop="userPhone">
        <el-input v-model="queryParams.userPhone" placeholder="请输入持仓用户手机号" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="股票名称" prop="stockName">
        <el-input v-model="queryParams.stockName" placeholder="请输入股票名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="股票GID" prop="stockGid">
        <el-input v-model="queryParams.stockGid" placeholder="请输入股票gid: 类型+代码(eg:sz0000001)" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="订单状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择订单状态" clearable size="small">
          <el-option label="全部" value="" />
          <el-option label="待审核" value="0" />
          <el-option label="已驳回" value="1" />
          <el-option label="已完成" value="2" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作工具栏 -->
    <el-row :gutter="10" class="mb8">
      <!-- <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="openForm(undefined)">新增</el-button>
      </el-col> -->
      <!-- <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          :loading="exportLoading" v-hasPermi="['t:stock-day-trading:export']">导出</el-button>
      </el-col> -->
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <!-- <el-table-column label="id" align="center" prop="id" /> -->
      <el-table-column label="用户ID" align="center" prop="userId" />
      <!-- <el-table-column label="用户昵称" align="center" prop="nickName" /> -->
      <!-- <el-table-column label="用户手机号" align="center" prop="userPhone" /> -->
      <el-table-column label="数量" align="center" prop="orderNum" />
      <el-table-column label="金额" align="center" prop="orderPrice" />
      <el-table-column label="币种" align="center" prop="currencyType" />
      <el-table-column label="股票价格" align="center" prop="price" />

      <!-- <el-table-column label="持仓订单" align="center" prop="positionSn" /> -->
      <!-- <el-table-column label="持仓类型" align="center" prop="positionType" /> -->
      <el-table-column label="订单状态" align="center" prop="status">
        <template v-slot="scope">
          <el-tag v-if="scope.row.status == 0">待审核</el-tag>
          <el-tag v-if="scope.row.status == 1" type="danger">已驳回</el-tag>
          <el-tag v-if="scope.row.status == 2" type="success">已完成</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="股票编码" align="center" prop="stockName" />
      <el-table-column label="股票GID" align="center" prop="stockGid" />
      <el-table-column label="涨跌类型" align="center" prop="stockStatus">
        <template v-slot="scope">
          <el-tag v-if="scope.row.stockStatus == 1" type="success"> 买涨 </el-tag>
          <el-tag v-if="scope.row.stockStatus == 2" type="danger">买跌 </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" prop="createTime" width="180">
        <template v-slot="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column fixed="right" min-width="150" label="操作" align="center" class-name="small-padding fixed-width"
        width="120">
        <template v-slot="scope">
          <el-button v-if="scope.row.status == 0" size="mini" type="text" icon="el-icon-edit"
            @click="openForm(scope.row.id)" v-hasPermi="['t:stock-day-trading:update']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['t:stock-day-trading:delete']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页组件 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNo" :limit.sync="queryParams.pageSize"
      @pagination="getList" />
    <!-- 对话框(添加 / 修改) -->
    <StockDayTradingForm ref="formRef" @success="getList" />
  </div>
</template>

<script>
import * as StockDayTradingApi from '@/api/stockdaytrading';
import StockDayTradingForm from './StockDayTradingForm';

import { getUserProfile } from "@/api/system/user";

export default {
  name: "StockDayTrading",
  components: {
    StockDayTradingForm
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
      // 日内交易列表
      list: [],
      // 是否展开，默认全部展开
      isExpandAll: true,
      // 重新渲染表格状态
      refreshTable: true,
      // 选中行
      currentRow: {},
      // 查询参数
      queryParams: {
        adminUserId: undefined,
        userType: undefined,
        pageNo: 1,
        pageSize: 10,
        positionType: null,
        positionSn: null,
        userId: null,
        nickName: null,
        userPhone: null,
        agentId: null,
        stockName: null,
        stockType: null,
        stockGid: null,
        stockStatus: null,
        price: null,
        market: null,
        remark: null,
        orderNum: null,
        orderPrice: null,
        currencyType: null,
        status: null,
        createTime: [],
        deptId: null,
      },
    };
  },
  created() {
    this.getUser()
  },
  methods: {
    async getUser() {
      const { data } = await getUserProfile()

      this.queryParams.adminUserId = data.userId
      this.queryParams.userType = data.userType
      await this.getList();

    },
    /** 查询列表 */
    async getList() {
      console.log(this.queryParams, 'this.queryParams');

      try {
        this.loading = true;
        const res = await StockDayTradingApi.getStockDayTradingPage(this.queryParams);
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
      await this.$modal.confirm('是否确认删除日内交易编号为"' + id + '"的数据项?')
      try {
        await StockDayTradingApi.deleteStockDayTrading(id);
        await this.getList();
        this.$modal.msgSuccess("删除成功");
      } catch { }
    },
    /** 导出按钮操作 */
    async handleExport() {
      await this.$modal.confirm('是否确认导出所有日内交易数据项?');
      try {
        this.exportLoading = true;
        const res = await StockDayTradingApi.exportStockDayTradingExcel(this.queryParams);
        this.$download.excel(res, '日内交易.xls');
      } catch {
      } finally {
        this.exportLoading = false;
      }
    },
  }
};
</script>
