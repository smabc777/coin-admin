<template>
  <div class="app-container">
    <SearchFormBox>
      <el-form
        :model="queryParams"
        ref="queryForm"
        size="small"
        :inline="true"
        v-show="showSearch"
      >
        <el-form-item label="交易对" prop="symbol">
          <el-input
            v-model="queryParams.symbol"
            placeholder="请输入交易对"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <!-- <el-form-item label="控制粒度 (分钟)" prop="granularity">
          <el-input
            v-model="queryParams.granularity"
            placeholder="请选择控制粒度"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item> -->
        <!-- <el-form-item label="状态" prop="walletType">
          <el-select
            v-model="queryParams.walletType"
            placeholder="请选择状态"
            clearable
          >
            <el-option
              v-for="dict in dict.type.t_address_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item> -->
        <el-form-item label="控盘策略" prop="model">
          <el-radio-group v-model="queryParams.model" @change="onModelChange">
            <el-radio-button
              v-for="item in modelList"
              :key="item.label"
              :label="item.value"
            >
              {{ item.label }}
            </el-radio-button>
          </el-radio-group>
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
      <el-row :gutter="10" class="mb8">
        <el-button
          size="mini"
          plain
          icon="el-icon-delete"
          type="danger"
          style="margin-left: 5px"
          v-hasPermi="['bussiness:trade-robot:remove']"
          @click="handleBetDelete"
        >
          多选删除
        </el-button>
        <right-toolbar
          :showSearch.sync="showSearch"
          @queryTable="getList"
        ></right-toolbar>
      </el-row>

      <el-table
        v-if="queryParams.model == 0"
        key="0"
        height="calc(100vh - 360px)"
        border
        v-loading="loading"
        :data="dataList"
        ref="multipleTable"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center"/>
        <el-table-column label="交易对" align="center" prop="symbol"/>
        <el-table-column label="浮动价格" align="center" prop="conPrice"/>
        <el-table-column label="止涨价格" align="center" prop="increasePrice"/>
        <el-table-column label="止跌价格" align="center" prop="fallingPrice"/>
        <el-table-column label="开始时间" align="center" prop="beginTime">
          <template slot-scope="scope">
            {{ TimeFormater(scope.row.beginTime).format("YYYY-MM-DD HH:mm") }}
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          align="center"
          width="80"
          class-name="small-padding fixed-width"
        >
          <template slot-scope="scope">
            <el-popover
              class="popover-table-menu"
              placement="bottom"
              width="50"
              trigger="click"
              v-model="scope.row.popoverShow"
            >
              <div class="popover-table-menu-btn-list">
                <el-button
                  size="mini"
                  plain
                  type="warning"
                  v-hasPermi="['bussiness:trade-robot:edit']"
                  @click="handleUpdate(scope.row)"
                >
                  修改
                </el-button>
                <el-button
                  size="mini"
                  plain
                  type="danger"
                  v-hasPermi="['bussiness:trade-robot:remove']"
                  @click="handleDelete(scope.row)"
                >
                  删除
                </el-button>
              </div>

              <div class="menu" slot="reference">···</div>
            </el-popover>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        v-else
        key="1"
        height="calc(100vh - 360px)"
        border
        v-loading="loading"
        :data="dataList"
        ref="multipleTable"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center"/>
        <el-table-column label="交易对" align="center" prop="symbol"/>
        <!-- <el-table-column label="控盘策略" align="center" prop="model">
          <template slot-scope="scope">
            {{ getModelName(scope.row.model) }}
          </template>
        </el-table-column> -->
        <!-- <el-table-column
          label="控制粒度 (分钟)"
          align="center"
          prop="granularity"
        /> -->
        <el-table-column
          label="浮动比例 (%)"
          align="center"
          prop="pricePencent"
        />

        <el-table-column label="最大涨幅" align="center" prop="increase"/>
        <el-table-column label="最大跌幅" align="center" prop="decline"/>
        <el-table-column label="开始时间" align="center" prop="beginTime">
          <template slot-scope="scope">
            {{ TimeFormater(scope.row.beginTime).format("YYYY-MM-DD HH:mm") }}
          </template>
        </el-table-column>
        <el-table-column label="结束时间" align="center" prop="endTime">
          <template slot-scope="scope">
            {{ TimeFormater(scope.row.endTime).format("YYYY-MM-DD HH:mm") }}
          </template>
        </el-table-column>
        <!-- <el-table-column label="状态" align="center" prop="usdtMonitor" /> -->
        <el-table-column
          label="操作"
          align="center"
          width="80"
          class-name="small-padding fixed-width"
        >
          <template slot-scope="scope">
            <el-popover
              class="popover-table-menu"
              placement="bottom"
              width="50"
              trigger="click"
              v-model="scope.row.popoverShow"
            >
              <div class="popover-table-menu-btn-list">
                <el-button
                  size="mini"
                  plain
                  type="success"
                  v-hasPermi="['bussiness:trade-robot:detail']"
                  @click="handlePriview(scope.row)"
                >
                  预览
                </el-button>
                <el-button
                  size="mini"
                  plain
                  type="warning"
                  v-hasPermi="['bussiness:trade-robot:edit']"
                  @click="handleUpdate(scope.row)"
                >
                  修改
                </el-button>
                <el-button
                  size="mini"
                  plain
                  type="danger"
                  v-hasPermi="['bussiness:trade-robot:remove']"
                  @click="handleDelete(scope.row)"
                >
                  删除
                </el-button>
              </div>

              <div class="menu" slot="reference">···</div>
            </el-popover>
          </template>
        </el-table-column>
      </el-table>

      <pagination
        v-show="total"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        @pagination="getList"
      />
      <el-dialog title="修改" :visible.sync="formModelOpen" :append-to-body="false">
        <el-form
          ref="form"
          :model="formModel0"
          label-width="150px"
          :inline="true"
        >
          <el-form-item label="交易对" prop="symbol">
            <el-input
              v-model="formModel0.symbol"
              disabled
            ></el-input>
          </el-form-item>
          <el-form-item label="浮动价格" prop="conPrice">
              <el-input
                v-model="formModel0.conPrice"
                :min="0"
                type="number"
                placeholder="请输入浮动价格"
                @keyup.enter.native="submit"
              >
                <template v-slot:append>USDT</template>
              </el-input>
          </el-form-item>
          <el-form-item label="止涨价格" prop="increasePrice">
            <el-input
              v-model="formModel0.increasePrice"
              :min="0"
              type="number"
              placeholder="请输入止涨价格"
            >
              <template v-slot:append>USDT</template>
            </el-input>
          </el-form-item>
          <el-form-item label="止跌价格" prop="fallingPrice">
            <el-input
              v-model="formModel0.fallingPrice"
              :min="0"
              type="number"
              placeholder="请输入止跌价格"
              @keyup.enter.native="submit"
            >
              <template v-slot:append>USDT</template>
            </el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button type="primary" @click="submit">确 定</el-button>
          <el-button @click="formModelOpen=false">取 消</el-button>
        </div>
      </el-dialog>
    </TableContentBox>
  </div>
</template>

<script>
import {
  getDataListApi,
  deleteDetailApi, updateDetailApi, saveTradeRobotApi, getSymbolListApi,
} from "@/api/bussiness/trade-robot.js";
import TimeFormater from "time-formater";

export default {
  name: "Info",
  dicts: ["t_address_type"],
  data() {
    return {
      formModelOpen: false,
      formModel0: {
        model: 0,
        id: '',
        // 交易对
        symbol: '',
        // 价格
        conPrice: '',
        // 止涨
        increasePrice: '',
        // 止跌
        fallingPrice: '',
      },
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 钱包地址授权详情表格数据
      dataList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userId: null,
        address: null,
        model: 0,
      },
      // 表单参数
      form: {},
      // 控盘策略列表
      modelList: [
        {value: 0, label: "跟随型趋势"},
        // { value: 1, label: "自定义趋势" },
        {value: 2, label: "秒杀型趋势"},
      ],
      // 多选数组
      multipleSelection: [],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /**
     * 提交
     */
    async submit() {

      if (this.formModel0.symbol == "") {
        this.$modal.msgError("交易对不能为空");
        return false;
      }
      if (!this.formModel0.conPrice) {
        this.$modal.msgError("请输入浮动价格");
        return false;
      }

      const res = await updateDetailApi(this.formModel0);
      if (res.code == 200) {
        this.$modal.msgSuccess(res.msg);
        this.formModel0.symbol = "";
        this.formModel0.conPrice = "";
        this.formModel0.increasePrice = "";
        this.formModel0.fallingPrice = "";
        this.formModelOpen = false
        this.getList();
      } else {
        this.$modal.msgError(res.msg);
      }

    },
    /**
     * 监听粒度改变
     */
    onModelChange(val) {
      // console.log("监听粒度改变", val);
      this.handleQuery();
    },
    toggleSelection(rows) {
      if (rows) {
        rows.forEach((row) => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    TimeFormater: TimeFormater,

    /**
     * 获取策略名
     * @param {*} val
     */
    getModelName(val) {
      return this.modelList.find((elem) => elem.value == val)?.label || "";
    },

    /** 查询钱包地址授权详情列表 */
    getList() {
      this.loading = true;
      getDataListApi(this.queryParams).then((response) => {
        this.dataList = response.rows.map((elem) => {
          elem.popoverShow = false;
          return elem;
        });
        this.total = response.total;
        this.loading = false;
      });
    },

    // 表单重置
    reset() {
      this.form = {};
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

    /** 预览 */
    handlePriview(row) {
      row.popoverShow = false;
      this.$router.push({
        path: "/bot/trade-robot",
        query: {id: row.id, type: "priview"},
      });
    },

    /** 修改 */
    handleUpdate(row) {
      if (row.model == 0) {
        this.formModel0.id = row.id
        this.formModel0.symbol = row.symbol
        this.formModel0.conPrice =row.conPrice
        this.formModel0.increasePrice = row.increasePrice
        this.formModel0.fallingPrice = row.fallingPrice
        this.formModelOpen = true
      }else {
        row.popoverShow = false;
        this.$router.push({
          path: "/bot/trade-robot",
          query: {id: row.id, type: "update"},
        });
      }


    },
    /** 删除 */
    async handleDelete(row) {
      row.popoverShow = false;
      const res = await deleteDetailApi(row.id);
      if (res.code == 200) {
        this.$modal.msgSuccess(res.msg);
        this.resetQuery();
      } else {
        this.$modal.msgError(res.msg);
      }
    },
    /** 批量删除 */
    handleBetDelete() {
      if (!this.multipleSelection.length) {
        this.$modal.msgError("请至少选择一项");
      } else {
        this.$confirm("确定要删除么?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(async () => {
            let ids = this.multipleSelection.map((item) => item.id);
            const res = await deleteDetailApi(ids);
            if (res.code == 200) {
              this.$modal.msgSuccess(res.msg);
              this.resetQuery();
            } else {
              this.$modal.msgError(res.msg);
            }
          })
          .catch(() => {
            this.$message({
              type: "info",
              message: "已取消删除",
            });
          });
      }
    },
  }
  ,
}
;
</script>
