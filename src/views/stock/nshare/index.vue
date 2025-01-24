<template>
  <div class="app-container">
    <!-- 搜索工作栏 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="新股名称" prop="name">
        <el-input v-model="queryParams.name" placeholder="请输入新股名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="申购代码" prop="code">
        <el-input v-model="queryParams.code" placeholder="请输入申购代码" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="状态" prop="isShow">
        <el-select v-model="queryParams.isShow" placeholder="请选择类型" clearable size="small">
          <el-option label="显示" value="1" />
          <el-option label="是隐藏" value="0" />
        </el-select>
      </el-form-item>
      <el-form-item label="类型" prop="newType">
        <el-select v-model="queryParams.newType" placeholder="请选择类型" clearable size="small">
          <el-option label="新股申购" value="1" />
          <el-option label="线下配售" value="2" />
          <el-option label="顶额配售" value="3" />
          <el-option label="IPO多配" value="4" />
        </el-select>
      </el-form-item>

      <!-- <el-form-item label="创建时间" prop="createTime">
        <el-date-picker v-model="queryParams.createTime" style="width: 240px" value-format="yyyy-MM-dd HH:mm:ss"
          type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
          :default-time="['00:00:00', '23:59:59']" />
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
          v-hasPermi="['stock:subscribe:create']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          :loading="exportLoading" v-hasPermi="['stock:subscribe:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="新股ID" align="center" prop="id" />
      <el-table-column width="140" label="股票GID" align="center" prop="stockGid" />

      <el-table-column label="新股名称" align="center" prop="name" />
      <el-table-column label="类型" align="center" prop="newType">
        <template v-slot="scope">


          <a-tag color="orange">
            {{
      scope.row.newType == "1"
        ? "新股申购"
        : scope.row.newType == "2" ? "线下配售" : scope.row.newType == "3" ? "顶额配售" : "IPO多配"
    }}
          </a-tag>
        </template>
      </el-table-column>
      <el-table-column label="申购代码" align="center" prop="code" />
      <el-table-column label="发行价格" align="center" prop="price" />
      <el-table-column label="股票现价" align="center" prop="nowPrice" />
      <el-table-column label="最大数量" align="center" prop="orderNumber" />
      <el-table-column label="股票类型" align="center" prop="stockType">
        <template v-slot="scope">
          <div>
            <a-tag color="orange">
              {{
      scope.row.stockType == "BR"
        ? "巴西"
        : "美股"
    }}
            </a-tag>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="状态" align="center" prop="isShow" width="100">
        <template v-slot="scope">
          <span v-if="scope.row.isShow == 0">隐藏</span>
          <span v-if="scope.row.isShow == 1">显示</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="锁定状态 0锁定 1不锁定" align="center" prop="isLock" /> -->
      <el-table-column label="锁定状态" align="center" prop="isShow" width="100">
        <template v-slot="scope">
          <span v-if="scope.row.isLock == 0">锁定</span>
          <span v-if="scope.row.isLock == 1">不锁定</span>
        </template>
      </el-table-column>
      <el-table-column label="申购日期" align="center" prop="subscribeTime" width="180">
        <template v-slot="scope">
          <span>{{ scope.row.subscribeTime }}</span>
        </template>
      </el-table-column>
      <el-table-column label="认缴日期" align="center" prop="subscriptionTime" width="180">
        <template v-slot="scope">
          <span>{{ scope.row.subscriptionTime }}</span>
        </template>
      </el-table-column>
      <el-table-column label="上市日期" align="center" prop="listingDate" width="180">
        <template v-slot="scope">
          <span>{{ scope.row.subscriptionTime }}</span>
        </template>
      </el-table-column>


      <el-table-column fixed="right" width="220" label="操作" align="center" class-name="small-padding fixed-width">
        <template v-slot="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="openForm(scope.row.id)"
            v-hasPermi="['stock:subscribe:update']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['stock:subscribe:delete']">删除</el-button>
          <el-button v-hasPermi="['stock:subscribe:updatePrice']" size="mini" type="text" icon="el-icon-edit"
            @click="getopenForm(scope.row.id)">资金修改</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页组件 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNo" :limit.sync="queryParams.pageSize"
      @pagination="getList" />
    <!-- 对话框(添加 / 修改) -->
    <SubscribeForm ref="formRef" @success="getList" />
    <ReviseForm ref="formrev" @success="getList" />
  </div>
</template>

<script>
import * as SubscribeApi from "@/api/stock/stock/nshare/index";
import SubscribeForm from "./SubscribeForm.vue";
import ReviseForm from "./ReviseForm.vue";



export default {
  name: "Subscribe",
  components: {
    SubscribeForm,
    ReviseForm,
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
      // 新股列表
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
        name: null,
        code: null,
        stockType: null,
        isShow: null,
        newType: null,
        createTime: [],
        // 数据字典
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
        const res = await SubscribeApi.getSubscribePage(this.queryParams);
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
    //修改资金密码
    getopenForm(id) {
      this.$refs["formrev"].open(id);
    },

    /** 删除按钮操作 */
    async handleDelete(row) {
      const id = row.id;
      await this.$modal.confirm('是否确认删除新股编号为"' + id + '"的数据项?');
      try {
        await SubscribeApi.deleteSubscribe(id);
        await this.getList();
        this.$modal.msgSuccess("删除成功");
      } catch { }
    },
    /** 导出按钮操作 */
    async handleExport() {
      await this.$modal.confirm("是否确认导出所有新股数据项?");
      try {
        this.exportLoading = true;
        const res = await SubscribeApi.exportSubscribeExcel(this.queryParams);
        this.$download.excel(res, "新股.xls");
      } catch {
      } finally {
        this.exportLoading = false;
      }
    },
  },
};
</script>
