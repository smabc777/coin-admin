<template>
  <div class="app-container">
    <!-- 搜索工作栏 -->
    <el-form v-show="showSearch" ref="queryForm" :inline="true" :model="queryParams" label-width="120px" size="small">
      <el-form-item label="订单id" prop="orderNo">
        <el-input v-model="queryParams.orderNo" clearable placeholder="请输入订单id" @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="用户真实姓名" prop="realName">
        <el-input v-model="queryParams.realName" clearable placeholder="请输入用户真实姓名" @keyup.enter.native="handleQuery" />
      </el-form-item>
      <!-- <el-form-item label="代理id" prop="agentId">
                <el-input v-model="queryParams.agentId" clearable placeholder="请输入代理id"
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <el-form-item label="用户id" prop="userId">
        <el-input v-model="queryParams.userId" clearable placeholder="请输入用户id" @keyup.enter.native="handleQuery" />
      </el-form-item>
      <!-- <el-form-item label="用户手机号" prop="phone">
                <el-input v-model="queryParams.phone" clearable placeholder="请输入用户手机号"
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
      <el-form-item label="新股代码" prop="newCode">
        <el-input v-model="queryParams.newCode" clearable placeholder="请输入新股代码" @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" clearable placeholder="请选择状态" size="small">
          <el-option label="已认购" value="1" />
          <el-option label="未中签" value="2" />
          <el-option label="已中签" value="3" />
          <el-option label="已缴纳" value="4" />
          <el-option label="已转持仓" value="5" />
          <el-option label="盘前卖出" value="6" />
        </el-select>
      </el-form-item>
      <el-form-item style="margin-left: 20px;">
        <el-button icon="el-icon-search" type="primary" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作工具栏 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button v-hasPermi="['stock:user-stock-subscribe:create']" icon="el-icon-plus" plain size="mini"
          type="primary" @click="openForm(undefined)">新增
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button v-hasPermi="['stock:user-stock-subscribe:export']" :loading="exportLoading" icon="el-icon-download"
          plain size="mini" type="warning" @click="handleExport">导出
        </el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="list" :show-overflow-tooltip="true" :stripe="true">
      <el-table-column align="center" label="用户id" prop="userId" />
      <el-table-column width="160px" align="center" label="订单id" prop="orderNo" />
      <!-- <el-table-column align="center" label="代理id" prop="agentId" /> -->
      <el-table-column width="160px" align="center" label="用户真实姓名" prop="realName" />
      <!-- <el-table-column width="160px" align="center" label="用户手机号" prop="phone" /> -->
      <el-table-column align="center" label="新股代码" prop="newCode" />
      <el-table-column width="160px" align="center" label="新股名称" prop="newName" />
      <el-table-column label="类型" align="center" prop="newType">
        <template v-slot="scope">
          <span v-if="scope.row.newType == 1">新股申购</span>
          <span v-if="scope.row.newType == 2"> 线下配售</span>
          <span v-if="scope.row.newType == 3"> 顶额申购 </span>
          <span v-if="scope.row.newType == 4"> IPO多配 </span>
        </template>
      </el-table-column>
      <el-table-column width="160px" align="center" label="保证金" prop="bond" />
      <el-table-column align="center" label="发行价格" prop="buyPrice" />
      <el-table-column align="center" label="申购数量" prop="applyNums" />
      <el-table-column align="center" label="中签数量" prop="applyNumber" />
      <el-table-column width="160px" align="center" label="已缴纳金额" prop="amoundPaid" />
      <el-table-column width="160px" align="center" label="未缴纳金额" prop="amoundPaid">
        <template v-slot="scope">
          <div>{{ scope.row.buyPrice * scope.row.applyNumber - scope.row.amoundPaid }}</div>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" prop="status">
        <template v-slot="scope">
          <span v-if="scope.row.status == 1">已认购</span>
          <span v-if="scope.row.status == 2">未中签</span>
          <span v-if="scope.row.status == 3">已中签</span>
          <span v-if="scope.row.status == 4">已缴纳</span>
          <span v-if="scope.row.status == 5">已转持仓</span>
          <span v-if="scope.row.status == 6">盘前卖出</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="申购添加时间" prop="addTime" width="180">
        <template v-slot="scope">
          <span>{{ parseTime(scope.row.addTime) }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column align="center" label="1 新股 2配售 3顶额配售" prop="newType"/> -->

      <!-- <el-table-column align="center" label="操作来源(0：用户 其他：管理员ID)" prop="orderSource"/> -->
      <!-- <el-table-column label="操作来源" align="center" prop="orderSource">
                <template v-slot="scope">
                    <span v-if="scope.row.orderSource == 0">用户</span>
                    <span v-else>管理员ID</span>
                </template>
            </el-table-column> -->
      <el-table-column width="240px" fixed="right" align="center" label="操作">

        <template v-slot="scope">
          <el-button v-if="scope.row.buyPrice * scope.row.applyNumber - scope.row.amoundPaid > 0"
            v-hasPermi="['stock:user-stock-subscribe:transAmount']" icon="el-icon-delete" size="mini" type="text"
            @click="settransAmount(scope.row)">资金划转
          </el-button>
          <el-button v-if="scope.row.status == 4 || (scope.row.status == 3 && scope.row.newType == 4)"
            v-hasPermi="['stock:user-stock-subscribe:position']" icon="el-icon-delete" size="mini" type="text"
            @click="setposition(scope.row)">转持仓
          </el-button>
          <el-button v-hasPermi="['stock:user-stock-subscribe:update']" icon="el-icon-edit" size="mini" type="text"
            @click="openForm(scope.row.id)">修改
          </el-button>
          <el-button v-hasPermi="['stock:user-stock-subscribe:delete']" icon="el-icon-delete" size="mini" type="text"
            @click="handleDelete(scope.row)">删除
          </el-button>

        </template>
      </el-table-column>
    </el-table>
    <!-- 分页组件 -->
    <pagination v-show="total > 0" :limit.sync="queryParams.pageSize" :page.sync="queryParams.pageNo" :total="total"
      @pagination="getList" />
    <!-- 对话框(添加 / 修改) -->
    <UserStockSubscribeForm ref="formRef" @success="getList" />
  </div>
</template>

<script>
import { Modal } from 'ant-design-vue'

import * as UserStockSubscribeApi from '@/api/stock/stock/subscribe';
import UserStockSubscribeForm from './UserStockSubscribeForm';
import ImageUpload from '@/components/ImageUpload';
import FileUpload from '@/components/FileUpload';
import Editor from '@/components/Editor';
import { getUserProfile } from "@/api/system/user";


export default {
  name: "UserStockSubscribe",
  components: {
    UserStockSubscribeForm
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
      // 用户新股申购列表
      list: [],
      // 是否展开，默认全部展开
      isExpandAll: true,
      // 重新渲染表格状态
      refreshTable: true,
      // 选中行
      currentRow: {},
      // 查询参数
      queryParams: {
        agentId: null,
        pageNo: 1,
        pageSize: 10,
        orderNo: null,
        realName: null,
        phone: null,
        newCode: null,
        status: null,
        newType: null,
        orderSource: null,
        userId: undefined,
        adminUserId: undefined,
        userType: undefined
      },
    };
  },
  created() {
    this.getUser();
  },
  methods: {
    getUser() {
      getUserProfile().then(response => {
        this.queryParams.adminUserId = response.data.userId
        this.queryParams.userType = response.data.userType

        this.getList()

      });

    },
    //转持仓
    setposition(item) {
      var that = this
      if (item.buyPrice * item.applyNumber - item.amoundPaid > 0) {
        Modal.confirm({
          title: '提示',
          content: `未缴纳资金${item.buyPrice * item.applyNumber - item.amoundPaid} 是否确定转持仓，
        转持仓后该持仓为锁定状态，
        再次划转资金后，需手动解锁`,
          onOk() {
            that.confirm(item)
          },
          onCancel() {
            console.log('Cancel')
          },
        })
      } else {
        that.confirm(item)

      }


    },
    confirm(item) {
      let that = this
      Modal.confirm({
        title: '提示',
        content: `是否继续转持仓操作？`,
        onOk() {
          let data = {
            id: item.id,
            newId: item.newId
          }
          UserStockSubscribeApi.setpositionapi(data).then((res) => {
            if (res.data) {
              that.$message.success("转入成功")
              that.getUser()
            } else {
              that.$message.error("转入失败")
            }
          })
        },
        onCancel() {
          console.log('Cancel')
        },
      })
    },
    settransAmount(item) {
      var that = this
      Modal.confirm({
        title: '提示',
        content: '确认划转吗？此操作不可恢复',
        onOk() {
          let data = {
            id: item.id,
          }
          UserStockSubscribeApi.settransAmountapi(data).then((res) => {
            if (res.data) {
              that.$message.success("划转成功")
              that.getUser()
            } else {
              that.$message.error("划转失败")
            }
          })
        },
        onCancel() {
          console.log('Cancel')
        },
      })
    },
    /** 查询列表 */
    async getList() {
      try {
        this.loading = true;
        const res = await UserStockSubscribeApi.getUserStockSubscribePage(this.queryParams);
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
      await this.$modal.confirm('是否确认删除用户新股申购编号为"' + id + '"的数据项?')
      try {
        await UserStockSubscribeApi.deleteUserStockSubscribe(id);
        await this.getUser();
        this.$modal.msgSuccess("删除成功");
      } catch {
      }
    },
    /** 导出按钮操作 */
    async handleExport() {
      await this.$modal.confirm('是否确认导出所有用户新股申购数据项?');
      try {
        this.exportLoading = true;
        const res = await UserStockSubscribeApi.exportUserStockSubscribeExcel(this.queryParams);
        this.$download.excel(res, '用户新股申购.xls');
      } catch {
      } finally {
        this.exportLoading = false;
      }
    },
  }
};
</script>
