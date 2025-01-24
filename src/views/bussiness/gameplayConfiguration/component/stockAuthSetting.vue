<template>
  <!-- 股票 -->
  <div class="app-container">
    <TableContentBox>
       <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button
              type="primary"
              plain
              icon="el-icon-plus"
              size="mini"
              @click="addBtn"
              v-hasPermi="['bussiness:currency:add']"
              >新增</el-button
            >
          </el-col>
        </el-row>
      <el-row>
        <p>生效或禁用修改下次启动生效</p>
      </el-row>
      <el-table
        height="calc(100vh - 360px)"
        border
        v-loading="loading"
        :data="orderList"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="名称" align="center" prop="name" />
        <el-table-column label="认证Key" align="center" prop="keyStr" />
        <el-table-column label="股票类型" align="center" prop="type" />
        <el-table-column label="股票市场" align="center" prop="market" />
        <el-table-column label="请求地址" align="center" prop="url" />

        <el-table-column label="状态" align="center" prop="isOpen">
          <template slot-scope="scope">
            <el-tag
              type="success"
              size="mini"
              plain
              v-if="scope.row.isOpen == true"
            >开启</el-tag
            >
            <el-tag
              type="info"
              size="mini"
              plain
              v-if="scope.row.isOpen == false"
            >关闭</el-tag
            >
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="150"
          align="center"
          class-coin="small-padding fixed-width"
        >
          <template slot-scope="scope">
            <el-button
              size="small"
              plain
              type="primary"
              @click="handleChange(scope.row)"
              v-hasPermi="['bussiness:user:edit']"
            >修改</el-button
            >

            <el-button
              size="small"
              plain
              type="danger"
              @click="cleanStock(scope.row)"
              v-hasPermi="['bussiness:user:remove']"
            >清理股票数据</el-button >

             <el-button
                size="small"
                plain
                type="primary"
                @click="saveStock(scope.row)"
                v-hasPermi="['bussiness:user:remove']"
                >同步股票数据</el-button>
          </template>
        </el-table-column>
      </el-table>
    </TableContentBox>

    <!-- 添加或修改金刚区-->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="500px"
      append-to-body
      @close="close"
    >
      <el-form ref="form" :model="form" label-width="100px">
        <el-form-item
          label="名称"
          prop="name"
          :rules="[{ required: true, message: '名称不能为空' }]"
        >
          <el-input v-model="form.name"
          /></el-form-item>
        <el-form-item
          label="认证KEY"
          prop="keyStr"
          :rules="[{ required: true, message: '认证KEY' }]"
        >
          <el-input v-model="form.keyStr"
          /></el-form-item>
        <el-form-item
          label="股票类型"
          prop="type"
          :rules="[
            { required: true, message: '股票类型不能为空' },
          ]"
        >
          <el-input v-model.number="form.type" />
        </el-form-item>

        <el-form-item
          label="市场以,分割"
          prop="market"
        >
          <el-input v-model.number="form.market" />
        </el-form-item>

        <el-form-item
          label="URL"
          prop="url"
        >
          <el-input v-model.number="form.url" />
        </el-form-item>


        <el-form-item label="状态" prop="isOpen">
          <el-switch
            v-model="form.isOpen"
            :active-value="true"
            :inactive-value="false"
          ></el-switch>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
    <router-view></router-view>
  </div>
</template>

<script>
import { getSettingConfig, saveSettingConfig } from "@/api/public.js";
import {cleanStockApi, saveStockApi} from "@/api/bussiness/stockSetting";
export default {
  coin: "Config",
  data() {
    return {
      currentTypeList: {},
      index: "",
      // 总条数
      total: 0,
      orderList: [],
      // 是否显示弹出层
      open: false,
      // 弹出层标题
      title: "",
      // 遮罩层
      loading: true,
      activecoin: "second",
      form: {},
      currentType: "",
      rules: {
        name: [{ required: true, message: "名称不能为空", trigger: "blur" }],
        keyStr: [
          { required: true, message: "产品密钥不能为空", trigger: "blur" },
        ],
        type: [
          {
            required: true,
            message: "类型不能为空",
            trigger: "blur",
          },
        ],
        market: [
          {
            required: true,
            message: "市场不能为空",
            trigger: "blur",
          },
        ],
      },
      currencyForm: {
        currencyList: [],
      },
    };
  },
  mounted() {
    this.getJinGangList();
  },
  methods: {
    close() {
      this.getJinGangList();
      this.reset();
    },
    reset() {
      this.resetForm("form");
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },

    async getJinGangList() {
      try {
        const res = await getSettingConfig("STOCK_AUTH_SETTING");
        if (res.code === 200) {
          const result = res.data;
          this.orderList = res.data;
          this.loading = false;
        }
      } catch (e) {
        console.log("请求失败");
      }
    },
    submitForm() {
      this.$refs["form"].validate((valid) => {
        let flag = true;
        if (valid) {
          if (this.form.change != undefined) {
            let data = [];
            data = this.orderList.map((item, index) => {
              if (item.name == this.currentType) {
                item = this.form;
              }
              return item;
            });
            saveSettingConfig("STOCK_AUTH_SETTING", data).then((res) => {
              if (res.code === 200) {
                this.$message({
                  message: "修改成功",
                  type: "success",
                });
                this.getJinGangList();
                this.open = false;
                this.reset();
              }
            });
          } else {
            this.form.isOpen = this.form.isOpen || "false";
            this.orderList.filter((item) => {
              if (item.name == this.form.name) {
                this.$modal.msgError("不能重复");
                flag = false;
              }
            });
            if (flag) {
              this.orderList.push(this.form);
              saveSettingConfig(
                "STOCK_AUTH_SETTING",
                JSON.stringify(this.orderList)
              ).then((res) => {
                if (res.code === 200) {
                  this.$message({
                    message: "保存成功",
                    type: "success",
                  });
                  this.getJinGangList();
                  this.open = false;
                  this.reset();
                }
              });
            }
          }
        }
      });
    },
    addBtn() {
      this.open = true;
      this.title = "新增股票认证配置";
      this.form = {};
      this.reset();
    },




    handleDelete(row) {
      let dataList = this.orderList.filter((item) => {
        return item.name != row.name;
      });
      saveSettingConfig("STOCK_AUTH_SETTING", JSON.stringify(dataList)).then((res) => {
        if (res.code === 200) {
          this.$message({
            message: "删除成功",
            type: "success",
          });
          this.getJinGangList();
        }
      });
    },
    handleChange(row) {
      this.form = row;
      this.form.sort = row.sort * 1;
      this.currentType = row.name;
      this.form["change"] = true;
      this.open = true;
      this.title = "修改股票认证配置";
    },

    cleanStock(row) {
      this.$modal
        .confirm('是否确认清理"' + row.type  + '的数据？')
        .then(function () {
          return cleanStockApi( row.type);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("清理成功");
        })
        .catch(() => { });
    },

    saveStock(row) {
      this.$modal
        .confirm('是否确认重新同步"' +  row.type + '"数据？')
        .then(function () {
          return saveStockApi( row.type);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("重新同步成功");
        })
        .catch(() => { });
    },
  },
};
</script>
<style lang="scss" scoped>

</style>
