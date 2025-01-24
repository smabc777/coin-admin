<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="100px">
      <el-form-item label="用户id" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入用户id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="交易时间" prop="tranTime">
        <el-date-picker clearable
          v-model="queryParams.tranTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择交易时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="股票logo" prop="logo">
        <el-input
          v-model="queryParams.logo"
          placeholder="请输入股票logo"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="股票代码" prop="symbol">
        <el-input
          v-model="queryParams.symbol"
          placeholder="请输入股票代码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="成交总量" prop="dealNum">
        <el-input
          v-model="queryParams.dealNum"
          placeholder="请输入成交总量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="可用数量" prop="enableNum">
        <el-input
          v-model="queryParams.enableNum"
          placeholder="请输入可用数量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="冻结资金" prop="freezeAmt">
        <el-input
          v-model="queryParams.freezeAmt"
          placeholder="请输入冻结资金"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="买入均价" prop="avgAmt">
        <el-input
          v-model="queryParams.avgAmt"
          placeholder="请输入买入均价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
<!--      <el-form-item label="交易所(股票市场)" prop="market">-->
<!--        <el-input-->
<!--          v-model="queryParams.market"-->
<!--          placeholder="请输入交易所(股票市场)"-->
<!--          clearable-->
<!--          @keyup.enter.native="handleQuery"-->
<!--        />-->
<!--      </el-form-item>-->
      <el-form-item label="订单编号" prop="orderNo">
        <el-input
          v-model="queryParams.orderNo"
          placeholder="请输入订单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="显示" prop="isShow">
        <el-select
          v-model="queryParams.isShow"
          style="width: 150px; margin-right: 10px"
        >
          <el-option label="显示" value="1"></el-option>
          <el-option label="隐藏" value="2"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="单主" prop="isMaster">
        <el-select
          v-model="queryParams.isMaster"
          style="width: 150px; margin-right: 10px"
        >
          <el-option label="是" value="1"></el-option>
          <el-option label="否" value="2"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="后台代理ids" prop="adminParentIds">
        <el-input
          v-model="queryParams.adminParentIds"
          placeholder="请输入后台代理ids"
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
          v-hasPermi="['bussiness:asset:add']"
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
          v-hasPermi="['bussiness:asset:edit']"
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
          v-hasPermi="['bussiness:asset:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bussiness:asset:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="assetList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="用户id" align="center" prop="userId" />
      <el-table-column label="交易时间" align="center" prop="tranTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.tranTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" prop="status" />
<!--      <el-table-column label="(0 正常交易 1 跟单交易)" align="center" prop="type" />-->
      <el-table-column label="股票logo" align="center" prop="logo" />
      <el-table-column label="股票代码" align="center" prop="symbol" />
      <el-table-column label="成交总量" align="center" prop="dealNum" />
      <el-table-column label="可用数量" align="center" prop="enableNum" />
      <el-table-column label="冻结资金" align="center" prop="freezeAmt" />
      <el-table-column label="买入均价" align="center" prop="avgAmt" />
<!--      <el-table-column label="交易所(股票市场)" align="center" prop="market" />-->
      <el-table-column label="订单编号" align="center" prop="orderNo" />
      <el-table-column label="是否显示" align="center" prop="isShow" >
        <template scope="{row}">
          {{row.isShow == 1 ? '显示' : '隐藏'}}
        </template>
      </el-table-column>
      <el-table-column label="单主" align="center" prop="isMaster" />
      <el-table-column label="后台代理ids" align="center" prop="adminParentIds" width="120px" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="120px">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bussiness:asset:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bussiness:asset:remove']"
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

    <!-- 添加或修改股票订单资产对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="用户id" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户id" />
        </el-form-item>
        <el-form-item label="交易时间" prop="tranTime">
          <el-date-picker clearable
            v-model="form.tranTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择交易时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="股票logo" prop="logo">
          <el-input v-model="form.logo" placeholder="请输入股票logo" />
        </el-form-item>
        <el-form-item label="编码(股票代码)" prop="symbol">
          <el-input v-model="form.symbol" placeholder="请输入编码(股票代码)" />
        </el-form-item>
        <el-form-item label="成交总量" prop="dealNum">
          <el-input v-model="form.dealNum" placeholder="请输入成交总量" />
        </el-form-item>
        <el-form-item label="可用数量" prop="enableNum">
          <el-input v-model="form.enableNum" placeholder="请输入可用数量" />
        </el-form-item>
        <el-form-item label="冻结资金" prop="freezeAmt">
          <el-input v-model="form.freezeAmt" placeholder="请输入冻结资金" />
        </el-form-item>
        <el-form-item label="买入均价" prop="avgAmt">
          <el-input v-model="form.avgAmt" placeholder="请输入买入均价" />
        </el-form-item>
        <el-form-item label="交易所(股票市场)" prop="market">
          <el-input v-model="form.market" placeholder="请输入交易所(股票市场)" />
        </el-form-item>
        <el-form-item label="订单编号" prop="orderNo">
          <el-input v-model="form.orderNo" placeholder="请输入订单编号" />
        </el-form-item>
        <el-form-item label="是否显示 1=显示  2=隐藏" prop="isShow">
          <el-input v-model="form.isShow" placeholder="请输入是否显示 1=显示  2=隐藏" />
        </el-form-item>
        <el-form-item label="是否为单主 1=否  2=是" prop="isMaster">
          <el-input v-model="form.isMaster" placeholder="请输入是否为单主 1=否  2=是" />
        </el-form-item>
        <el-form-item label="后台代理ids" prop="adminParentIds">
          <el-input v-model="form.adminParentIds" placeholder="请输入后台代理ids" />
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
import { listAsset, getAsset, delAsset, addAsset, updateAsset } from "@/api/stock/order";

export default {
  name: "Asset",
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
      // 股票订单资产表格数据
      assetList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userId: null,
        tranTime: null,
        status: null,
        type: null,
        logo: null,
        symbol: null,
        dealNum: null,
        enableNum: null,
        freezeAmt: null,
        avgAmt: null,
        market: null,
        orderNo: null,
        isShow: null,
        isMaster: null,
        adminParentIds: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        createTime: [
          { required: true, message: "创建时间不能为空", trigger: "blur" }
        ],
        updateTime: [
          { required: true, message: "更新时间不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询股票订单资产列表 */
    getList() {
      this.loading = true;
      listAsset(this.queryParams).then(response => {
        this.assetList = response.rows;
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
        tranTime: null,
        status: null,
        type: null,
        logo: null,
        symbol: null,
        dealNum: null,
        enableNum: null,
        freezeAmt: null,
        avgAmt: null,
        market: null,
        orderNo: null,
        isShow: null,
        isMaster: null,
        adminParentIds: null,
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
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加股票订单资产";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getAsset(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改股票订单资产";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateAsset(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addAsset(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除股票订单资产编号为"' + ids + '"的数据项？').then(function() {
        return delAsset(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bussiness/asset/export', {
        ...this.queryParams
      }, `asset_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
