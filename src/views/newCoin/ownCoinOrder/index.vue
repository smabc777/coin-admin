<template>
  <div class="app-container">
    <SearchFormBox>
      <el-form
        :model="queryParams"
        ref="queryForm"
        size="small"
        :inline="true"
        v-show="showSearch"
        label-width="120px"
      >
        <el-form-item label="订单号" prop="orderId">
          <el-input
            v-model="queryParams.orderId"
            placeholder="请输入订单号"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="用户ID" prop="userId">
          <el-input
            v-model="queryParams.userId"
            placeholder="请输入用户ID"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="配售币种ID" prop="ownId">
          <el-input
            v-model="queryParams.ownId"
            placeholder="请输入配售币种ID"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="配售币种" prop="ownCoin">
          <el-input
            v-model="queryParams.ownCoin"
            placeholder="请输入配售币种"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="配售额" prop="amount">
          <el-input
            v-model="queryParams.amount"
            placeholder="请输入配售额"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="配售数量" prop="number">
          <el-input
            v-model="queryParams.number"
            placeholder="请输入配售数量"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="配售价" prop="price">
          <el-input
            v-model="queryParams.price"
            placeholder="请输入配售价"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            icon="el-icon-search"
            size="mini"
            @click="handleQuery"
          >搜索
          </el-button
          >
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置
          </el-button
          >
        </el-form-item>
      </el-form>
    </SearchFormBox>
    <TableContentBox>
<!--      <el-row :gutter="10" class="mb8">-->
<!--        <el-col :span="1.5">-->
<!--          <el-button-->
<!--            type="primary"-->
<!--            plain-->
<!--            icon="el-icon-plus"-->
<!--            size="mini"-->
<!--            @click="handleAdd"-->
<!--            v-hasPermi="['bussiness:ownCoinOrder:add']"-->
<!--          >新增-->
<!--          </el-button-->
<!--          >-->
<!--        </el-col>-->
<!--        <el-col :span="1.5">-->
<!--          <el-button-->
<!--            type="success"-->
<!--            plain-->
<!--            icon="el-icon-edit"-->
<!--            size="mini"-->
<!--            :disabled="single"-->
<!--            @click="handleUpdate"-->
<!--            v-hasPermi="['bussiness:ownCoinOrder:edit']"-->
<!--          >修改-->
<!--          </el-button-->
<!--          >-->
<!--        </el-col>-->
<!--        <el-col :span="1.5">-->
<!--          <el-button-->
<!--            type="danger"-->
<!--            plain-->
<!--            icon="el-icon-delete"-->
<!--            size="mini"-->
<!--            :disabled="multiple"-->
<!--            @click="handleDelete"-->
<!--            v-hasPermi="['bussiness:ownCoinOrder:remove']"-->
<!--          >删除-->
<!--          </el-button-->
<!--          >-->
<!--        </el-col>-->
<!--        &lt;!&ndash; <el-col :span="1.5">-->
<!--          <el-button-->
<!--            type="warning"-->
<!--            plain-->
<!--            icon="el-icon-download"-->
<!--            size="mini"-->
<!--            @click="handleExport"-->
<!--            v-hasPermi="['bussiness:ownCoinOrder:export']"-->
<!--            >导出</el-button-->
<!--          >-->
<!--        </el-col>-->
<!--        <right-toolbar-->
<!--          :showSearch.sync="showSearch"-->
<!--          @queryTable="getList"-->
<!--        ></right-toolbar>-->
<!--        &ndash;&gt;-->
<!--      </el-row>-->

      <el-table
        height="calc(100vh - 360px)"
        border
        v-loading="loading"
        :data="ownCoinOrderList"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center"/>
        <!-- <el-table-column label="订单ID" align="center" prop="id" /> -->
        <el-table-column label="订单号" align="center" prop="orderId" >
          <template slot-scope="scope">
            <el-link
              :underline="false"
              v-clipboard="scope.row.orderId"
              v-clipboard:success="clipboardSuccess"
            >{{ scope.row.orderId }} <i class="el-icon-copy-document"></i>
            </el-link>
          </template>
        </el-table-column>
        <el-table-column label="用户ID" align="center" prop="userId"/>
        <el-table-column label="配售币种ID" align="center" prop="ownId"/>
        <el-table-column label="配售币种" align="center" prop="ownCoin"/>
        <el-table-column label="配售额" align="center" prop="amount"/>
        <el-table-column label="配售数量" align="center" prop="number"/>
        <el-table-column label="中签数量" align="center" prop="winNumber"/>
        <el-table-column label="配售价" align="center" prop="price"/>
        <el-table-column label="创建订单" align="center" prop="createTime"/>
        <el-table-column label="订单状态" align="center" prop="status">
          <template slot-scope="scope">

            <el-tag v-if="scope.row.status == '1'">未审核</el-tag>
            <el-tag type="info" v-if="scope.row.status == '2'">已审核</el-tag>
            <el-tag type="success" v-if="scope.row.status == '3'"
            >已完成
            </el-tag
            >
            <el-tag type="warning" v-if="scope.row.status == '4'"
            >待退款
            </el-tag
            >
            <el-tag v-if="scope.row.status == '5'">未审核已退款</el-tag>
            <el-tag type="warning" v-if="scope.row.status == '6'"
            >已解锁
            </el-tag
            >
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          align="center"
          class-name="small-padding fixed-width"
        >
          <template slot-scope="scope">
            <div class="btns">
              <!-- <el-button
                v-if="scope.row.status == '1'"
                size="small"
                type="primary"
                plain
                @click="handleUpdate(scope.row)"
                v-hasPermi="['bussiness:ownCoinOrder:edit']"
                >修改</el-button
              > -->
              <el-button
                v-if="scope.row.status == '1'"
                size="small"
                type="warning"
                plain
                @click="handleAudit(scope.row)"
                v-hasPermi="['bussiness:ownCoinOrder:edit']"
              >中签审核
              </el-button>

              <el-button
                v-if="
                  scope.row.status == '2' ||
                  scope.row.status == '3' ||
                  scope.row.status == '5' ||
                  scope.row.status == '6'
                "
                size="small"
                type="success"
                plain
                @click="handleAudit(scope.row)"
                v-hasPermi="['bussiness:ownCoinOrder:edit']"
              >查看
              </el-button>
              <el-button
                v-if="
                  scope.row.status == '2' ||
                  scope.row.status == '3' ||
                  scope.row.status == '5' ||
                  scope.row.status == '6'
                "
                plain
                size="small"
                type="danger"
                @click="handleDelete(scope.row)"
                v-hasPermi="['bussiness:ownCoinOrder:remove']"
              >删除
              </el-button>
              <el-button
                v-if="scope.row.status == '4'"
                size="small"
                type="warning"
                plain
                @click="handleRefund(scope.row)"
              >退款
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        @pagination="getList"
      />
    </TableContentBox>

    <!-- 添加或修改配售订单对话框 -->
    <el-dialog :title="title" :visible.sync="open" append-to-body>
      <el-form
        ref="form"
        :model="form"
        :rules="rules"
        label-width="120px"
        :inline="true"
      >
        <el-form-item label="用户ID" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户ID" />
        </el-form-item>

        <el-form-item label="币种ID" prop="ownId">
          <el-input
            v-model="form.ownId"
            placeholder="请输入配售币种ID"
          />
        </el-form-item>

        <el-form-item label="订单状态" prop="status">
          <el-input
            v-model="form.status"
            placeholder="请输入订单状态"
          />
        </el-form-item>

        <el-form-item label="配售币种" prop="ownCoin">
          <el-input
            v-model="form.ownCoin"
            placeholder="请输入配售币种"
          />
        </el-form-item>
        <el-form-item label="配售数量" prop="number">
          <el-input v-model="form.number" placeholder="请输入配售数量"/>
        </el-form-item>
        <el-form-item label="配售价" prop="price">
          <el-input v-model="form.price" placeholder="请输入配售价"/>
        </el-form-item>
        <el-form-item label="上级用户IDS" prop="adminUserIds">
          <el-input
            v-model="form.adminUserIds"
            placeholder="请输入上级用户IDS"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 审核配售订单对话框 -->
    <el-dialog title="配售订单" :visible.sync="open2" append-to-body>
      <el-form
        ref="form"
        :model="form"
        label-width="120px"
        :inline="true"
        :rules="rules2"
      >
        <el-form-item label="订单ID" prop="orderId">
          <el-input
            v-model="form.orderId"
            placeholder="请输入订单ID"
            disabled
          />
        </el-form-item>
        <el-form-item label="配售币种ID" prop="ownId">
          <el-input
            v-model="form.ownId"
            placeholder="请输入配售币种ID"
            disabled
          />
        </el-form-item>
        <el-form-item label="配售币种" prop="ownCoin">
          <el-input
            v-model="form.ownCoin"
            placeholder="请输入配售币种"
            disabled
          />
        </el-form-item>
        <!-- <el-form-item label="配售额" prop="amount">
          <el-input v-model="form.amount" placeholder="请输入配售额" disabled />
        </el-form-item> -->
        <el-form-item label="配售数量" prop="number">
          <el-input
            v-model="form.number"
            placeholder="请输入配售数量"
            disabled
          />
        </el-form-item>
        <!-- <el-form-item label="中签率(0~100%)" prop="winNumber">
          <el-input
            v-if="
              form.status == '2' || form.status == '3' || form.status == '5'
            "
            disabled
            v-model="form.winNumber"
            placeholder="请输入中签率"
            onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
          />
          <el-input
            v-else
            v-model="form.winNumber"
            placeholder="请输入中签率"
            onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
          />
        </el-form-item> -->
        <!-- <el-form-item label="中签数量">
          <el-input :value="number22" disabled />
        </el-form-item> -->
        <el-form-item
          label="中签率(0~100%)"
          prop="zhongqianlv"
          v-if="form.status == '2' || form.status == '3' || form.status == '5'"
        >
          <el-input
            disabled
            v-model="form.zhongqianlv"
            placeholder="请输入中签率"
            onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
          />
        </el-form-item>
        <el-form-item label="中签率(0~100%)" prop="zhongqianlv" v-else>
          <el-input
            placeholder="请输入中签率"
            v-model="form.zhongqianlv"
            @focus="focus1"
            @input="changeMsg()"
            type="number"
            oninput="if(value<=0){value=''} if(value>100){value=100}"
          />
        </el-form-item>
        <el-form-item label="中签数量" v-if="form.status == '2' || form.status == '3' || form.status == '5'"
                      prop="zhongqianshuliang">
          <el-input v-model="form.zhongqianshuliang" disabled/>
        </el-form-item>
        <el-form-item label="中签数量" prop="zhongqianshuliang" v-else>
          <el-input
            placeholder="请输入中签数量"
            v-model="form.zhongqianshuliang"
            @focus="focus2"
            @input="changeMsg()"
            type="number"
            :oninput="`if(value<=0){value=''} if(value>${maxNum}){value=${maxNum}}`"
          />
        </el-form-item>
        <el-form-item label="配售价" prop="price">
          <el-input v-model="form.price" placeholder="请输入配售价" disabled/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer" v-if="form.status == '1'">
        <el-button type="primary" @click="submitAudit">通过</el-button>
        <el-button @click="cancelAudit">取消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {_mul, _div} from "@/views/bussiness/trade-robot/decimal.js";
import {
  listOwnCoinOrder,
  getOwnCoinOrder,
  delOwnCoinOrder,
  addOwnCoinOrder,
  updateOwnCoinOrder,
  auditOwnCoinOrder,
  refundOwnCoinOrder,
} from "@/api/bussiness/ownCoinOrder";
import {_toFixed} from "../../bussiness/trade-robot/decimal";

export default {
  name: "OwnCoinOrder",
  data() {
    var checkWinNumber = (rule, value, callback) => {
      setTimeout(() => {
        if (value > this.form.number || value < 0) {
          callback(new Error("中签数量不能超过配售数量"));
        } else {
          callback();
        }
      }, 200);
    };
    return {
      maxNum: "",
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
      // 配售订单表格数据
      ownCoinOrderList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      open2: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        orderId: null,
        userId: null,
        ownId: null,
        ownCoin: null,
        amount: null,
        number: null,
        price: null,
        status: null,
        adminUserIds: null,
        adminParentIds: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
      rules2: {
        winNumber: [{validator: checkWinNumber, trigger: "blur"}],
      },
      showzhongqianlv: false,
      showzhongqianshuliang: false,
    };
  },
  created() {
    this.getList();
  },
  computed: {
    number22() {
      if (this.form.number && this.form.winNumber) {
        // this.form.number/this.form.winNumber
        return _toFixed(
          _div(_mul(this.form.number, this.form.winNumber), 100),
          2
        );
      }
      return 0;
    },
  },
  watch: {
    "form.zhongqianlv": {
      handler(newVal, oldVal) {
        if (newVal == NaN) {
          newVal = oldVal;
        }
        if (this.showzhongqianlv) {
          console.log("zhongqianlv", newVal);
          if (this.form.number && newVal) {
            this.form.zhongqianshuliang = Number(
              _toFixed(
                _div(
                  _mul(Number(this.form.number), Number(this.form.zhongqianlv)),
                  100
                ),
                2
              ) || ""
            );
          }
        }
      },
      immediate: true,
    },
    "form.zhongqianshuliang": {
      handler(newVal) {
        if (newVal == NaN) {
          newVal = oldVal;
        }
        if (this.showzhongqianshuliang) {
          console.log("zhongqianshuliang", newVal);

          if (this.form.number && newVal) {
            this.form.zhongqianlv = Number(
              _toFixed(
                _mul(
                  _div(
                    Number(this.form.zhongqianshuliang),
                    Number(this.form.number)
                  ),
                  100
                ),
                2
              ) || ""
            );
          }
        }
      },
      immediate: true,
    },
  },
  methods: {
    focus1() {
      this.showzhongqianlv = true;
      this.showzhongqianshuliang = false;
    },
    focus2() {
      this.showzhongqianlv = false;
      this.showzhongqianshuliang = true;
    },
    /** 复制代码成功 */
    clipboardSuccess() {
      this.$modal.msgSuccess("复制成功");
    },
    /** 查询配售订单列表 */
    getList() {
      this.loading = true;
      listOwnCoinOrder(this.queryParams).then((response) => {
        this.ownCoinOrderList = response.rows;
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
        orderId: null,
        userId: null,
        ownId: null,
        ownCoin: null,
        amount: null,
        number: null,
        price: null,
        status: null,
        adminUserIds: null,
        adminParentIds: null,
        createTime: null,
        updateTime: null,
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
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加配售订单";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getOwnCoinOrder(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改配售订单";
      });
    },
    /** 审核按钮操作 */
    handleAudit(row) {
      this.reset();
      const id = row.id || this.ids;
      getOwnCoinOrder(id).then((response) => {
        this.form = response.data;
        this.open2 = true;
        console.log(response.data);
        this.maxNum = this.form.number;
        this.$set(this.form, "zhongqianlv", this.form.winNumber || "");
        this.$set(
          this.form,
          "zhongqianshuliang",
          _div(_mul(this.form.winNumber, this.form.number), 100) || ""
        );
        console.log(this.form, 999888)
      });
    },
    changeMsg() {
      this.$forceUpdate();
    },
    submitAudit() {
      let params = {
        id: this.form.id,
        userId: this.form.userId, //用户
        ownId: this.form.ownId, //订阅币种ID
        amount: this.form.amount, //修改后的配售金额
        number: this.form.number, //修改后的配售数量
      };
      if (this.form.zhongqianlv) {
        params["winNumber"] = Number(this.form.zhongqianlv);
      }
      this.$refs["form"].validate((valid) => {
        if (valid) {
          auditOwnCoinOrder(params).then((res) => {
            this.$modal.msgSuccess("审核通过");
            this.open2 = false;
            this.getList();
          });
          console.log(params, 99999)
        }
      });
    },
    cancelAudit() {
      this.open2 = false;
      this.reset();
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateOwnCoinOrder(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addOwnCoinOrder(this.form).then((response) => {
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
      this.$modal
        .confirm('是否确认删除配售订单编号为"' + ids + '"的数据项？')
        .then(function () {
          return delOwnCoinOrder(ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {
        });
    },
    /** 退款按钮操作 */
    handleRefund(row) {
      console.log(555, row);
      const ids = row.id || this.ids;
      let params = {
        id: ids,
        userId: row.userId, //用户
        ownId: row.ownId, //订阅币种ID
      };
      this.$modal
        .confirm('是否确认订单编号为"' + ids + '"的订单进行退款？')
        .then(() => {
          refundOwnCoinOrder(params).then((res) => {
            this.getList();
            this.$modal.msgSuccess("退款成功");
          });
        })
        .catch(() => {
        });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "bussiness/ownCoinOrder/export",
        {
          ...this.queryParams,
        },
        `ownCoinOrder_${new Date().getTime()}.xlsx`
      );
    },
  },
};
</script>
<style scoped lang="scss">
.btns {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;

  button {
    // width: 60px;
    flex: 1;
    margin: 5px;
  }
}
</style>
