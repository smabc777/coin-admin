<template>
  <div class="app-container">
    <!-- 搜索工作栏 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="用户id" prop="userId">
        <el-input v-model="queryParams.userId" placeholder="请输入用户id" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="用户姓名" prop="userName">
        <el-input v-model="queryParams.userName" placeholder="请输入用户姓名" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>

      <!-- <el-form-item label="大宗股票ID" prop="dzId">
                <el-input v-model="queryParams.dzId" placeholder="请输入大宗股票ID" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <!-- 产品名称<el-form-item label="大宗交易折扣" prop="discount">
                <el-input v-model="queryParams.discount" placeholder="请输入大宗交易折扣" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <!-- <el-form-item label="股票交易数量" prop="transactionNum">
                <el-input v-model="queryParams.transactionNum" placeholder="请输入股票交易数量" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="购买现价" prop="price">
                <el-input v-model="queryParams.price" placeholder="请输入购买现价" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <el-form-item label="产品名称" prop="stockName">
        <el-input v-model="queryParams.stockName" placeholder="请输入股票名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <!-- <el-form-item label="类型" prop="stockType">
                <el-select v-model="queryParams.stockType" placeholder="请选择类型" clearable size="small">
                    <el-option label="请选择字典生成" value="" />
                </el-select>
            </el-form-item> -->
      <el-form-item label="Gid/Coin" prop="stockGid">
        <el-input v-model="queryParams.stockGid" placeholder="请输入股票gid" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <!-- <el-form-item label="锁定状态 0锁定 1不锁定" prop="isLock">
                <el-input v-model="queryParams.isLock" placeholder="请输入锁定状态 0锁定 1不锁定" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="状态 1是显示 0是隐藏" prop="isShow">
                <el-input v-model="queryParams.isShow" placeholder="请输入状态 1是显示 0是隐藏" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <!-- <el-form-item label="市场类型" prop="market">
                <el-input v-model="queryParams.market" placeholder="请输入市场类型" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <!-- <el-form-item label="订单描述" prop="remark">
                <el-input v-model="queryParams.remark" placeholder="请输入订单描述" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <!-- <el-form-item label="创建时间" prop="createTime">
                <el-date-picker v-model="queryParams.createTime" style="width: 240px" value-format="yyyy-MM-dd HH:mm:ss"
                    type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
                    :default-time="['00:00:00', '23:59:59']" />
            </el-form-item> -->
      <!-- <el-form-item label="预留字段" prop="param">
                <el-input v-model="queryParams.param" placeholder="请输入预留字段" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <!-- <el-form-item label="预留数字" prop="number">
                <el-input v-model="queryParams.number" placeholder="请输入预留数字" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作工具栏 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="openForm(undefined)"
          v-hasPermi="['stock:dz-order:create']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          :loading="exportLoading" v-hasPermi="['stock:dz-order:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column width="200" label="主键ID" align="center" prop="id" />
      <el-table-column label="用户id" align="center" prop="userId" />
      <el-table-column label="用户姓名" align="center" prop="userName" />
      <el-table-column width="120" label="产品ID" align="center" prop="dzId" />
      <el-table-column v-if="!['cmmetrics'].includes(_getConfig('_APP_ENV'))" width="120" label="大宗交易折扣" align="center"
        prop="discount" />
      <el-table-column width="120" label="交易数量" align="center" prop="transactionNum" />
      <el-table-column label="购买现价" align="center">
        <template v-slot="scope">
          <div>
            {{
              ["cmmetrics"].includes(_getConfig("_APP_ENV"))
                ? scope.row.vipPrice
                : scope.row.price
            }}
          </div>
        </template>
      </el-table-column>
      <el-table-column label="订单状态" align="center">
        <template v-slot="scope">
          <div>
            <a-tag :color="scope.row.status == '1'
              ? 'orange'
              : scope.row.status == '2'
                ? 'red'
                : scope.row.status == '3'
                  ? 'blue'
                  : 'green'
              ">
              {{
                scope.row.status == "0"
                  ? "初始状态"
                  : scope.row.status == "1"
                    ? "已转持仓"
                    : scope.row.status == "3"
                      ? "已平仓"
                      : "驳回"
              }}
            </a-tag>
          </div>
        </template>
      </el-table-column>
      <el-table-column width="140" label="产品名称" align="center" prop="stockName" />

      <el-table-column label="类型" align="center" prop="stockType">
        <template v-slot="scope">
          <div>
            <a-tag color="orange">
              {{
                scope.row.stockType == "BR"
                  ? "巴西股"
                  : scope.row.stockType == "US"
                    ? "美股"
                    : "虚拟币"
              }}
            </a-tag>
          </div>
        </template>
      </el-table-column>
      <el-table-column width="120" label="Gid/Coin" align="center" prop="stockGid" />
      <!-- <el-table-column label="锁定状态" align="center" prop="isLock">
        <template v-slot="scope">
          <span>{{ scope.row.isLock == 0 ? "锁定" : "不锁定" }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="状态" align="center" prop="isShow">
        <template v-slot="scope">
          <span>{{ scope.row.isShow == 0 ? "隐藏" : "显示" }}</span>
        </template>
      </el-table-column>
      <el-table-column label="市场类型" align="center" prop="market" />
      <el-table-column label="创建时间" align="center" prop="createTime" width="180">
        <template v-slot="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="预留字段" align="center" prop="param" /> -->
      <!-- <el-table-column label="预留数字" align="center" prop="number" /> -->
      <el-table-column fixed="right" width="260" label="操作" align="center">
        <template v-slot="scope">
          <!-- <el-button
            v-hasPermi="['stock:dz-order:lock']"
            size="mini"
            type="text"
            v-if="scope.row.status == 0"
            @click="isLockflag(scope.row)"
            >{{ scope.row.isLock == 0 ? "解锁" : "锁定" }}</el-button
          > -->
          <el-button size="mini" type="text" v-hasPermi="['stock:user-position:buyStockDz']"
            v-if="scope.row.status == 0" @click="addbuyStock(scope.row, undefined)">创建持仓</el-button>
          <el-button size="mini" type="text" v-if="scope.row.status == 0" @click="addbuyStockbo(scope.row, 2)"
            v-hasPermi="['stock:dz-order:turnDownStockDzz']">驳回</el-button>
          <el-button size="mini" type="text" v-if="scope.row.status == 0" icon="el-icon-edit"
            @click="openForm(scope.row.id)" v-hasPermi="['stock:dz-order:update']">修改</el-button>
          <el-button size="mini" type="text" v-if="
            scope.row.stockType !== 'BR' &&
            scope.row.stockType !== 'US' &&
            scope.row.status == 1
          " v-hasPermi="['stock:user-position:buyCoinDz']" @click="handlebuyCoinDz(scope.row)">货币划转</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" v-hasPermi="['stock:dz-order:delete']"
            @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页组件 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNo" :limit.sync="queryParams.pageSize"
      @pagination="getList" />
    <!-- 对话框(添加 / 修改) -->
    <DzOrderForm ref="formRef" @success="getList" />
  </div>
</template>

<script>
import * as DzOrderApi from "@/api/stock/stockdzorder";
import DzOrderForm from "./DzOrderForm.vue";
import { getUserProfile } from "@/api/system/user";

import { _getConfig } from "@/utils/public";

export default {
  name: "DzOrder",
  components: {
    DzOrderForm,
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
      // 大宗交易订单列表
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
        userId: null,
        userName: null,
        agentId: null,
        dzId: null,
        discount: null,
        transactionNum: null,
        price: null,
        stockName: null,
        stockType: null,
        stockGid: null,
        isLock: null,
        isShow: null,
        market: null,
        remark: null,
        createTime: [],
        param: null,
        number: null,
        adminUserId: undefined,
        userType: undefined,
      },
    };
  },
  created() {
    this.getUser();
  },
  methods: {
    getUser() {
      getUserProfile().then((response) => {
        this.queryParams.adminUserId = response.data.userId;
        this.queryParams.userType = response.data.userType;

        this.getList();
      });
    },
    async isLockflag(row) {
      let data = {
        id: row.id,
        isLock: row.isLock == 0 ? 1 : 0,
      };
      await this.$modal.confirm(row.isLock == 0 ? "是否解锁?" : "是否锁定?");
      try {
        console.log(data);
        await DzOrderApi.dzlock(data);
        await this.getList();
        this.$modal.msgSuccess(row.isLock == 0 ? "解锁成功" : "锁定成功");
      } catch {
        console.log(1212);
      }
    },
    async addbuyStock(row, id) {
      let data = {
        id: row.id.toString(),
        status: id,
      };
      await this.$modal.confirm("是否确认转持仓?");
      try {
        console.log(data);
        await DzOrderApi.buyStockDz(data);
        await this.getList();
        this.$modal.msgSuccess("转持仓成功");
      } catch {
        console.log(1212);
      }
    },
    async addbuyStockbo(row, id) {
      let data = {
        id: row.id.toString(),
        status: id,
      };
      await this.$modal.confirm("是否驳回?");
      try {
        console.log(data);
        await DzOrderApi.turnDownStockDz(data);
        await this.getList();
        this.$modal.msgSuccess("驳回成功");
      } catch {
        console.log(1212);
      }
    },
    /** 查询列表 */
    async getList() {
      try {
        this.loading = true;
        const res = await DzOrderApi.getDzOrderPage(this.queryParams);
        this.list = res.data.list;
        this.total = res.data.total;
      } finally {
        this.loading = false;
      }
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNo = 1;
      this.getUser();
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
      await this.$modal.confirm(
        '是否确认删除大宗交易订单编号为"' + id + '"的数据项?'
      );
      try {
        await DzOrderApi.deleteDzOrder(id);
        await this.getList();
        this.$modal.msgSuccess("删除成功");
      } catch { }
    },
    async handlebuyCoinDz(row) {
      const id = row.id;
      await this.$modal.confirm(
        '是否确认划转大宗交易订单编号为"' + id + '"的数据项?'
      );
      try {
        await DzOrderApi.dzbuyCoinDz({ id: id });
        await this.getList();
        this.$modal.msgSuccess("货币划转成功");
      } catch { }
    },
    /** 导出按钮操作 */
    async handleExport() {
      await this.$modal.confirm("是否确认导出所有大宗交易订单数据项?");
      try {
        this.exportLoading = true;
        const res = await DzOrderApi.exportDzOrderExcel(this.queryParams);
        this.$download.excel(res, "大宗交易订单.xls");
      } catch {
      } finally {
        this.exportLoading = false;
      }
    },
  },
};
</script>
<style lang="scss" scoped></style>
