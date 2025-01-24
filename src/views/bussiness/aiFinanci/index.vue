<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm"
             size="small" :inline="true" v-show="showSearch"
             label-width="100px">
      <el-form-item label="ID" prop="id">
        <el-input
          v-model="queryParams.id"
          placeholder="请输入"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="名称" prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="类别" prop="category">
        <el-select v-model="queryParams.category" clearable>
          <el-option
              v-for="dict in dict.type.ai_category"
              :key="dict.label"
              :label="dict.label"
              :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="周期(天)" prop="days">
        <el-input
          v-model="queryParams.days"
          placeholder="请输入时间周期"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>

      <el-form-item label="最小投资金额" prop="limitMin">
        <el-input
          v-model="queryParams.limitMin"
          placeholder="请输入最小投资金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="最大投资金额" prop="limitMax">
        <el-input
          v-model="queryParams.limitMax"
          placeholder="请输入最大投资金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建日期">
        <el-date-picker
          v-model="daterangeCreatedTime"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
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
          v-hasPermi="['bussiness:ai_product:add']"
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
          v-hasPermi="['bussiness:ai_product:edit']"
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
          v-hasPermi="['bussiness:ai_product:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bussiness:ai_product:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="ai_productList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="ID" align="center" prop="id" />
      <el-table-column label="名称" align="center" prop="title" />
      <el-table-column label="图标" align="center" prop="icon" />
      <el-table-column label="状态" align="center" prop="status" >
        <template slot-scope="scope">
          <span>{{ scope.row.status==1?'开启':'关闭' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="时间周期(天)" align="center" prop="days" />
      <el-table-column label="类别" align="center" prop="category" >
        <template slot-scope="scope">
          <dict-tag
              size="mini"
              :options="dict.type.ai_category"
              :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="手续费" align="center" prop="fee" />
      <el-table-column label="描述" align="center" prop="description" />
      <el-table-column label="日平均收益" align="center" prop="dayEarn" />
      <el-table-column label="月平均收益" align="center" prop="monthEarn" />
      <el-table-column label="年平均收益" align="center" prop="yearEarn" />
      <el-table-column label="季度平均收益" align="center" prop="seasonEarn" />
      <el-table-column label="购买人数" align="center" prop="buyers" />
      <el-table-column label="排序" align="center" prop="ordered" />
      <el-table-column label="日平均最小收益" align="center" prop="limitEarnMin" />
      <el-table-column label="日平均最大收益" align="center" prop="limitEarnMaxn" />
      <el-table-column label="最小投资金额" align="center" prop="limitMin" />
      <el-table-column label="最大投资金额" align="center" prop="limitMax" />
      <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bussiness:ai_product:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bussiness:ai_product:remove']"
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

    <!-- 添加或修改AI产品对话框 -->
    <el-dialog :title="title" :visible.sync="open"  append-to-body>
      <el-form ref="form"
               :model="form"
               :rules="rules"
               label-width="120px"
               :inline="true">
        <el-form-item label="名称" prop="title">
          <el-input v-model="form.title" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="图标" prop="icon">
          <el-input v-model="form.icon" placeholder="请输入图标" />
        </el-form-item>
        <el-form-item label="时间周期(天)" prop="days">
          <el-input v-model="form.days" placeholder="请输入时间周期" />
        </el-form-item>
        <el-form-item label="类别" prop="category">
          <el-select v-model="form.category" clearable>
            <el-option
                v-for="dict in dict.type.ai_category"
                :key="dict.label"
                :label="dict.label"
                :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="手续费" prop="fee">
          <el-input v-model="form.fee" placeholder="请输入手续费" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="日平均最小收益" prop="limitEarnMin">
          <el-input v-model="form.limitEarnMin" placeholder="请输入日平均最小收益" />
        </el-form-item>
        <el-form-item label="日平均最大收益" prop="limitEarnMaxn">
          <el-input v-model="form.limitEarnMaxn" placeholder="请输入日平均最大收益" />
        </el-form-item>
        <el-form-item label="日平均收益" prop="dayEarn">
          <el-input v-model="form.dayEarn" placeholder="请输入日平均收益" />
        </el-form-item>
        <el-form-item label="月平均收益" prop="monthEarn">
          <el-input v-model="form.monthEarn" placeholder="请输入月平均收益" />
        </el-form-item>
        <el-form-item label="年平均收益" prop="yearEarn">
          <el-input v-model="form.yearEarn" placeholder="请输入年平均收益" />
        </el-form-item>
        <el-form-item label="季度平均收益" prop="seasonEarn">
          <el-input v-model="form.seasonEarn" placeholder="请输入季度平均收益" />
        </el-form-item>
        <el-form-item label="购买人数" prop="buyers">
          <el-input v-model="form.buyers" placeholder="请输入购买人数" />
        </el-form-item>
        <el-form-item label="排序" prop="ordered">
          <el-input v-model="form.ordered" placeholder="请输入排序" />
        </el-form-item>
        <el-form-item label="最小投资金额" prop="limitMin">
          <el-input v-model="form.limitMin" placeholder="请输入最小投资金额" />
        </el-form-item>
        <el-form-item label="最大投资金额" prop="limitMax">
          <el-input v-model="form.limitMax" placeholder="请输入最大投资金额" />
        </el-form-item>
        <el-form-item label="创建时间" prop="createdTime">
          <el-date-picker clearable
            v-model="form.createdTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择创建时间">
          </el-date-picker>
        </el-form-item>

        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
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
import { listAi_product, getAi_product, delAi_product, addAi_product, updateAi_product } from "@/api/bussiness/ai_product";

export default {
  name: "Ai_product",
  dicts: [
    'ai_category',
  ],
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
      // AI产品表格数据
      ai_productList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 备注时间范围
      daterangeCreatedTime: [],
      // 备注时间范围
      daterangeUpdatedTime: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        id: null,
        title: null,
        icon: null,
        status: null,
        days: null,
        category: null,
        fee: null,
        description: null,
        dayEarn: null,
        monthEarn: null,
        yearEarn: null,
        seasonEarn: null,
        buyers: null,
        ordered: null,
        limitEarnMin: null,
        limitEarnMaxn: null,
        limitMin: null,
        limitMax: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        title: [
          { required: true, message: "名称不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询AI产品列表 */
    getList() {
      this.loading = true;
      this.queryParams.params = {};
      if (null != this.daterangeCreatedTime && '' != this.daterangeCreatedTime) {
        this.queryParams.params["beginCreatedTime"] = this.daterangeCreatedTime[0];
        this.queryParams.params["endCreatedTime"] = this.daterangeCreatedTime[1];
      }
      if (null != this.daterangeUpdatedTime && '' != this.daterangeUpdatedTime) {
        this.queryParams.params["beginUpdatedTime"] = this.daterangeUpdatedTime[0];
        this.queryParams.params["endUpdatedTime"] = this.daterangeUpdatedTime[1];
      }
      listAi_product(this.queryParams).then(response => {
        this.ai_productList = response.rows;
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
        title: null,
        icon: null,
        status: null,
        days: null,
        category: null,
        fee: null,
        description: null,
        dayEarn: null,
        monthEarn: null,
        yearEarn: null,
        seasonEarn: null,
        buyers: null,
        ordered: null,
        limitEarnMin: null,
        limitEarnMaxn: null,
        limitMin: null,
        limitMax: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
        remark: null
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
      this.daterangeCreatedTime = [];
      this.daterangeUpdatedTime = [];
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
      this.title = "添加AI产品";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getAi_product(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改AI产品";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateAi_product(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addAi_product(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除AI产品编号为"' + ids + '"的数据项？').then(function() {
        return delAi_product(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bussiness/ai_product/export', {
        ...this.queryParams
      }, `ai_product_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
