<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="用户ID" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入用户ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单ID" prop="orderId">
        <el-input
          v-model="queryParams.orderId"
          placeholder="请输入订单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="币种ID" prop="ownId">
        <el-input
          v-model="queryParams.ownId"
          placeholder="请输入申购币种ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="申购币种" prop="ownCoin">
        <el-input
          v-model="queryParams.ownCoin"
          placeholder="请输入申购币种"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="中签数量" prop="winNumber">
        <el-input
          v-model="queryParams.winNumber"
          placeholder="请输入订单中签数量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="申购价" prop="price">
        <el-input
          v-model="queryParams.price"
          placeholder="请输入申购价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
          <el-option
            v-for="dict in dict.type.own_coin_sell_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="上级用户" prop="adminUserIds">
        <el-input
          v-model="queryParams.adminUserIds"
          placeholder="请输入上级用户IDS"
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
          v-hasPermi="['bussiness:apply_order:add']"
        >新增
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['bussiness:apply_order:edit']"
        >修改
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['bussiness:apply_order:remove']"
        >删除
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bussiness:apply_order:export']"
        >导出
        </el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table height="calc(100vh - 360px)" border
              v-loading="loading" :data="apply_orderList"
              @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center"/>
      <el-table-column label="主键" align="center" prop="id"/>
      <el-table-column label="用户ID" align="center" prop="userId"/>
      <el-table-column label="订单ID" align="center" prop="orderId"/>
      <el-table-column label="币种ID" align="center" prop="ownId"/>
      <el-table-column label="币种" align="center" prop="ownCoin"/>
      <el-table-column label="中签数量" align="center" prop="winNumber"/>
      <el-table-column label="申购价" align="center" prop="price"/>
      <el-table-column label="状态" align="center" prop="status">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status == 1">未审核</el-tag>
          <el-tag type="info" v-if="scope.row.status == 2">已审核</el-tag>
          <el-tag type="success" v-if="scope.row.status == 3"
          >已完成
          </el-tag
          >
          <el-tag type="warning" v-if="scope.row.status == 4"
          >待退款
          </el-tag
          >
          <el-tag v-if="scope.row.status == 5">未审核已退款</el-tag>
          <el-tag type="warning" v-if="scope.row.status == 6"
          >已解锁
          </el-tag
          >
        </template>
      </el-table-column>
      <el-table-column label="上级用户IDS" align="center" prop="adminUserIds"/>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            v-if="scope.row.status == 2 "
            size="small"
            plain
            type="warning"
            @click="subscribeUpdate(scope.row)"
            v-hasPermi="['bussiness:apply_order:edit']"
          >认缴申购
          </el-button>
          <el-button
            v-if=" scope.row.status== 1"
            size="small"
            plain
            type="success"
            @click="handleUpdate2(scope.row)"
            v-hasPermi="['bussiness:apply_order:edit']"
          >审核
          </el-button>
          <!--          <el-button-->
          <!--            size="small"-->
          <!--            type="primary"-->
          <!--            plain-->
          <!--            @click="handleUpdate(scope.row)"-->
          <!--            v-hasPermi="['bussiness:apply_order:edit']"-->
          <!--          >修改-->
          <!--          </el-button>-->
          <el-button
            size="small"
            plain
            type="danger"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bussiness:apply_order:remove']"
          >删除
          </el-button>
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

    <!-- 确认认缴对话框 -->
    <el-dialog title="认缴申购" :visible.sync="subscribeOpen" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px" :inline="true">
        <el-form-item label="用户ID" prop="userId">
          <el-input v-model="form.userId" disabled placeholder="请输入用户ID"/>
        </el-form-item>
        <el-form-item label="申购币种ID" prop="ownId">
          <el-input v-model="form.ownId" disabled placeholder="请输入申购币种ID"/>
        </el-form-item>
        <el-form-item label="申购币种" prop="ownCoin">
          <el-input v-model="form.ownCoin" disabled placeholder="请输入申购币种"/>
        </el-form-item>
        <el-form-item label="中签数量" prop="winNumber">
          <el-input v-model="form.winNumber"  placeholder="请输入订单中签数量"/>
        </el-form-item>
        <el-form-item label="申购价" prop="price">
          <el-input v-model="form.price" disabled placeholder="请输入申购价"/>
        </el-form-item>
        <el-form-item label="认缴金额(usdt)">
          <div>{{ (form.winNumber * form.price).toFixed(2) + 'usdt' }}</div>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="subscribeUpdate(false)">确认认缴</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 审核对话框 -->
    <el-dialog title="审核" :visible.sync="subscribeOpen2" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px" :inline="true">
        <el-form-item label="用户ID" prop="userId">
          <el-input v-model="form.userId" disabled placeholder="请输入用户ID"/>
        </el-form-item>
        <el-form-item label="申购币种ID" prop="ownId">
          <el-input v-model="form.ownId" disabled placeholder="请输入申购币种ID"/>
        </el-form-item>
        <el-form-item label="申购币种" prop="ownCoin">
          <el-input v-model="form.ownCoin" disabled placeholder="请输入申购币种"/>
        </el-form-item>
        <el-form-item label="中签数量" prop="winNumber">
          <el-input v-model="form.winNumber" placeholder="请输入订单中签数量"/>
        </el-form-item>
        <el-form-item label="申购价" prop="price">
          <el-input v-model="form.price" disabled placeholder="请输入申购价"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="reviewUpdate">审核通过</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 添加编辑对话框 -->
    <el-dialog :title="title" :visible.sync="open" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px" :inline="true">
        <el-form-item label="用户ID" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户ID"/>
        </el-form-item>
        <el-form-item label="申购币种ID" prop="ownId">
          <el-input v-model="form.ownId" placeholder="请输入申购币种ID"/>
        </el-form-item>
        <el-form-item label="申购币种" prop="ownCoin">
          <el-input v-model="form.ownCoin" placeholder="请输入申购币种"/>
        </el-form-item>
        <el-form-item label="发布数量">
          <el-input v-model="form.number" disabled/>
        </el-form-item>
        <el-form-item label="中签数量" prop="winNumber">
          <el-input v-model="form.winNumber" placeholder="中签数量不能大于发布数量"/>
        </el-form-item>

        <el-form-item label="申购价" prop="price">
          <el-input v-model="form.price" placeholder="请输入申购价"/>
        </el-form-item>
        <el-form-item label="订单状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择订单状态">
            <el-option
              v-for="dict in dict.type.own_coin_sell_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="上级用户IDS" prop="adminUserIds">
          <el-input v-model="form.adminUserIds" placeholder="请输入上级用户IDS"/>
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
import {
  listApply_order,
  getApply_order,
  delApply_order,
  addApply_order,
  updateApply_order,
  editPlacing_order,
  payForOrder_order,
} from "@/api/bussiness/placingOrder";

export default {
  name: "placingOrder",
  dicts: ['own_coin_status', 'own_coin_sell_status'],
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
      // apply_order表格数据
      apply_orderList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      subscribeOpen: false,
      subscribeOpen2: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userId: null,
        orderId: null,
        ownId: null,
        ownCoin: null,
        amount: null,
        number: null,
        winNumber: null,
        price: null,
        status: null,
        adminUserIds: null,
        adminParentIds: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {}
    };
  },
  created() {
    this.getList();
  },
  methods: {
    // 审核
    reviewUpdate() {
      if (this.form.winNumber <= 0){
        this.$modal.msgError("请输入中签数量");
        return
      }

      this.form.status = 2;
      editPlacing_order(this.form).then(res => {
        if (res.code == 200) {
          this.$modal.msgSuccess("审核成功");
          this.subscribeOpen2 = false
          this.reset()
          this.getList()
        }
      })
    },
    // 认缴
    subscribeUpdate(row) {
      if (row) {
        this.reset();
        const id = row.id || this.ids
        getApply_order(id).then(response => {
          this.form = response.data;
          this.subscribeOpen = true;
        });
      } else {
        payForOrder_order(this.form).then(res => {
          if (res.code == 200) {
            this.$modal.msgSuccess("认缴成功");
            this.subscribeOpen = false;
            this.reset()
            this.getList()
          }
        })
      }
    },
    /** 查询apply_order列表 */
    getList() {
      this.loading = true;
      listApply_order(this.queryParams).then(response => {
        this.apply_orderList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.subscribeOpen = false;
      this.subscribeOpen2 = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        userId: null,
        orderId: null,
        ownId: null,
        ownCoin: null,
        amount: null,
        number: null,
        winNumber: null,
        price: null,
        status: null,
        adminUserIds: null,
        adminParentIds: null,
        createTime: null,
        updateTime: null,
        createBy: null,
        updateBy: null,
        remark: null,
        userOrderLimited: 5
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
      this.title = "创建申购订单";
    },
    /** 修改按钮操作 */
    handleUpdate2(row, type) {
      this.reset();
      const id = row.id || this.ids
      getApply_order(id).then(response => {
        this.form = response.data;
        this.subscribeOpen2 = true
        this.title = "审核订单";
      });
    },
    /** 修改按钮操作 */
    handleUpdate(row, type) {
      this.reset();
      const id = row.id || this.ids
      getApply_order(id).then(response => {
        this.form = response.data;
        this.subscribeOpen2 = true
        this.open = true;
        this.title = "修改订单";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            if (this.form.winNumber > this.form.number) {
              this.$modal.msgError("中签数量不能大于发布数量");
              return
            }
            updateApply_order(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addApply_order(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除apply_order编号为"' + ids + '"的数据项？').then(function () {
        return delApply_order(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bussiness/apply_order/export', {
        ...this.queryParams
      }, `apply_order_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
