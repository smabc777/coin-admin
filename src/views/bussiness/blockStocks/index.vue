<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="90px">
      <el-form-item label="大宗名称" prop="stockName">
        <el-input v-model="queryParams.stockName" placeholder="请输入大宗名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="股票原名称" prop="stockOldName">
        <el-input v-model="queryParams.stockOldName" placeholder="请输入股票原名称" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="股票代码" prop="stockCode">
        <el-input v-model="queryParams.stockCode" placeholder="请输入股票代码" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="推广价格" prop="price">
        <el-input v-model="queryParams.price" placeholder="请输入推广价格" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="手续费率" prop="feeRate">
        <el-input v-model="queryParams.feeRate" placeholder="请输入手续费率" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="最小购买数" prop="numMin">
        <el-input v-model="queryParams.numMin" placeholder="请输入最小购买数" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="开始时间" prop="startTime">
        <el-input v-model="queryParams.startTime" placeholder="请输入开始时间" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="结束时间" prop="endTime">
        <el-input v-model="queryParams.endTime" placeholder="请输入结束时间" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="显示" prop="isShow">
        <el-select v-model="queryParams.isShow" style="width: 150px; margin-right: 10px">
          <el-option label="显示" value="1"></el-option>
          <el-option label="隐藏" value="2"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['bussiness:dz:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['bussiness:dz:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['bussiness:dz:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['bussiness:dz:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="dzList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="大宗名称" align="center" prop="stockName" />
      <el-table-column label="股票原名称" align="center" prop="stockOldName" width="120px" />
      <el-table-column label="股票代码" align="center" prop="stockCode" />
      <el-table-column label="股票logo" align="center" prop="logo">
        <template scope="{row}">
          <img :src="row.logo" alt="" style="width: 60px;height: 60px;">
        </template>
      </el-table-column>
      <el-table-column label="推广价格" align="center" prop="price" />
      <el-table-column label="手续费率" align="center" prop="feeRate" />
      <el-table-column label="交易所" align="center" prop="market" />
      <el-table-column label="最小购买数" align="center" prop="numMin" width="120px" />
      <el-table-column label="开始时间" align="center" prop="startTime" />
      <el-table-column label="结束时间" align="center" prop="endTime" />
      <el-table-column label="是否显示" align="center" prop="isShow">
        <template scope="{row}">
          {{ row.isShow == 1 ? '显示' : '隐藏' }}
        </template>
      </el-table-column>
      <el-table-column label="订单描述" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="120px">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['bussiness:dz:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['bussiness:dz:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改大宗股票对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="大宗名称" prop="stockName">
          <el-input v-model="form.stockName" placeholder="请输入大宗名称" />
        </el-form-item>
        <el-form-item label="股票原名称" prop="stockOldName">
          <el-input v-model="form.stockOldName" placeholder="请输入股票原名称" />
        </el-form-item>
        <el-form-item label="股票代码" prop="stockCode">
          <el-input v-model="form.stockCode" placeholder="请输入股票代码" />
        </el-form-item>
        <el-form-item label="股票logo" prop="logo">
          <el-input v-model="form.logo" placeholder="请输入股票logo" />
        </el-form-item>
        <el-form-item label="推广价格" prop="price">
          <el-input v-model="form.price" placeholder="请输入推广价格(自定义买入价)" />
        </el-form-item>
        <el-form-item label="手续费率" prop="feeRate">
          <el-input v-model="form.feeRate" placeholder="请输入手续费率" />
        </el-form-item>
        <el-form-item label="交易所" prop="market">
          <el-input v-model="form.market" placeholder="请输入交易所(股票市场)" />
        </el-form-item>
        <el-form-item label="最小购买数量" prop="numMin">
          <el-input v-model="form.numMin" placeholder="请输入最小购买数量" />
        </el-form-item>
        <el-form-item label="开始时间" prop="startTime">
          <el-input v-model="form.startTime" placeholder="请输入开始时间" />
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-input v-model="form.endTime" placeholder="请输入结束时间" />
        </el-form-item>
        <el-form-item label="是否显示" prop="isShow">
          <el-select v-model="queryParams.isShow" style="width: 150px; margin-right: 10px">
            <el-option label="显示" value="1"></el-option>
            <el-option label="隐藏" value="2"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="订单描述" prop="remark">
          <el-input v-model="form.remark" placeholder="请输入订单描述" />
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
import { listDz, getDz, delDz, addDz, updateDz } from "@/api/bussiness/blockStocks";

export default {
  name: "blockStocks",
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
      // 大宗股票表格数据
      dzList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        stockName: null,
        stockOldName: null,
        stockCode: null,
        logo: null,
        price: null,
        feeRate: null,
        market: null,
        numMin: null,
        startTime: null,
        endTime: null,
        isShow: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        price: [
          { required: true, message: "推广价格(自定义买入价)不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询大宗股票列表 */
    getList() {
      this.loading = true;
      listDz(this.queryParams).then(response => {
        this.dzList = response.rows;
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
        stockName: null,
        stockOldName: null,
        stockCode: null,
        logo: null,
        price: null,
        feeRate: null,
        market: null,
        numMin: null,
        startTime: null,
        endTime: null,
        isShow: null,
        remark: null,
        createTime: null,
        updateTime: null,
        createBy: null,
        updateBy: null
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
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加大宗股票";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getDz(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改大宗股票";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateDz(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addDz(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除大宗股票编号为"' + ids + '"的数据项？').then(function () {
        return delDz(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bussiness/dz/export', {
        ...this.queryParams
      }, `dz_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
