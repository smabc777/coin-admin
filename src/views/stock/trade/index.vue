<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="用户id" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入用户id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单编号" prop="orderNo">
        <el-input
          v-model="queryParams.orderNo"
          placeholder="请输入订单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['bussiness:order:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['bussiness:order:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['bussiness:order:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bussiness:order:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="orderList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="用户id" align="center" prop="userId" />
      <el-table-column label="订单类型" align="center" prop="type" />
      <el-table-column label="委托类型" align="center" prop="delegateType" />
      <el-table-column label="状态" align="center" prop="status" />
      <el-table-column label="订单编号" align="center" prop="orderNo" width="180px" />
      <el-table-column label="交易币种" align="center" prop="symbol" />
      <el-table-column label="结算币种" align="center" prop="coin" />
      <el-table-column label="委托总量" align="center" prop="delegateTotal" />
      <el-table-column label="委托价格" align="center" prop="delegatePrice" />
      <el-table-column label="委托价值" align="center" prop="delegateValue" />
      <el-table-column label="委托时间" align="center" prop="delegateTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.delegateTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="成交总量" align="center" prop="dealNum" />
      <el-table-column label="成交价格" align="center" prop="dealPrice" />
      <el-table-column label="成交价值" align="center" prop="dealValue" />
      <el-table-column label="成交时间" align="center" prop="dealTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.dealTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="手续费" align="center" prop="fee" />
      <el-table-column label="后台代理ids" align="center" prop="adminParentIds" width="100" />
<!--      <el-table-column label="${comment}" align="center" prop="searchValue" />-->
<!--      <el-table-column label="${comment}" align="center" prop="remark" />-->
      <el-table-column label="订单资产ID" align="center" prop="assetId" width="100" />
      <el-table-column label="交易所" align="center" prop="market" />
      <el-table-column label="盈亏金额" align="center" prop="profitAndLoss" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="120px">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bussiness:order:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bussiness:order:remove']"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改股票交易订单对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="用户id" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户id" />
        </el-form-item>
        <el-form-item label="订单编号" prop="orderNo">
          <el-input v-model="form.orderNo" placeholder="请输入订单编号" />
        </el-form-item>
        <el-form-item label="交易币种" prop="symbol">
          <el-input v-model="form.symbol" placeholder="请输入交易币种" />
        </el-form-item>
        <el-form-item label="结算币种" prop="coin">
          <el-input v-model="form.coin" placeholder="请输入结算币种" />
        </el-form-item>
        <el-form-item label="委托总量" prop="delegateTotal">
          <el-input v-model="form.delegateTotal" placeholder="请输入委托总量" />
        </el-form-item>
        <el-form-item label="委托价格" prop="delegatePrice">
          <el-input v-model="form.delegatePrice" placeholder="请输入委托价格" />
        </el-form-item>
        <el-form-item label="委托价值" prop="delegateValue">
          <el-input v-model="form.delegateValue" placeholder="请输入委托价值" />
        </el-form-item>
        <el-form-item label="委托时间" prop="delegateTime">
          <el-date-picker clearable
            v-model="form.delegateTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择委托时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="成交总量" prop="dealNum">
          <el-input v-model="form.dealNum" placeholder="请输入成交总量" />
        </el-form-item>
        <el-form-item label="成交价格" prop="dealPrice">
          <el-input v-model="form.dealPrice" placeholder="请输入成交价格" />
        </el-form-item>
        <el-form-item label="成交价值" prop="dealValue">
          <el-input v-model="form.dealValue" placeholder="请输入成交价值" />
        </el-form-item>
        <el-form-item label="成交时间" prop="dealTime">
          <el-date-picker clearable
            v-model="form.dealTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择成交时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="手续费" prop="fee">
          <el-input v-model="form.fee" placeholder="请输入手续费" />
        </el-form-item>
        <el-form-item label="后台代理ids" prop="adminParentIds">
          <el-input v-model="form.adminParentIds" placeholder="请输入后台代理ids" />
        </el-form-item>
<!--        <el-form-item label="${comment}" prop="searchValue">-->
<!--          <el-input v-model="form.searchValue" type="textarea" placeholder="请输入内容" />-->
<!--        </el-form-item>-->
<!--        <el-form-item label="${comment}" prop="remark">-->
<!--          <el-input v-model="form.remark" placeholder="请输入${comment}" />-->
<!--        </el-form-item>-->
        <el-form-item label="订单资产ID" prop="assetId">
          <el-input v-model="form.assetId" placeholder="请输入订单资产ID" />
        </el-form-item>
        <el-form-item label="交易所" prop="market">
          <el-input v-model="form.market" placeholder="请输入交易所" />
        </el-form-item>
        <el-form-item label="盈亏金额" prop="profitAndLoss">
          <el-input v-model="form.profitAndLoss" placeholder="请输入盈亏金额" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listOrder, getOrder, delOrder, addOrder, updateOrder } from "@/api/stock/trade";

export default {
  name: "Order",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 股票交易订单表格数据
      orderList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userId: null,
        orderNo: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询股票交易订单列表 */
    getList() {
      this.loading = true;
      listOrder(this.queryParams).then(response => {
        this.orderList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        userId: null,
        type: null,
        delegateType: null,
        status: null,
        orderNo: null,
        symbol: null,
        coin: null,
        delegateTotal: null,
        delegatePrice: null,
        delegateValue: null,
        delegateTime: null,
        dealNum: null,
        dealPrice: null,
        dealValue: null,
        dealTime: null,
        fee: null,
        adminParentIds: null,
        createTime: null,
        updateTime: null,
        searchValue: null,
        createBy: null,
        updateBy: null,
        remark: null,
        assetId: null,
        market: null,
        profitAndLoss: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加股票交易订单";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getOrder(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改股票交易订单";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateOrder(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addOrder(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除股票交易订单编号为"' + ids + '"的数据项？').then(function() {
        return delOrder(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bussiness/order/export', {
        ...this.queryParams
      }, `order_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
