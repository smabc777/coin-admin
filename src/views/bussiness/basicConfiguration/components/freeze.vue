<template>
  <!-- 交易对 -->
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
            >新增</el-button
          >
        </el-col>
      </el-row>
      <el-table
        height="calc(100vh - 360px)"
        border
        v-loading="loading"
        :data="orderList"
      >
        <el-table-column label="key" align="center" prop="key" />
        <el-table-column label="开关" align="center" prop="open">
          <template slot-scope="scope">
            <el-tag type="success" size="mini" plain v-if="scope.row.open"
              >开启</el-tag
            >
            <el-tag type="info" size="mini" plain v-else>关闭</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="描述" align="center" prop="name" />
        <el-table-column label="备注" align="center" prop="remark" />
        <el-table-column
          label="操作"
          fixed="right"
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
              >修改</el-button
            >

            <el-button
              size="small"
              plain
              type="danger"
              @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableContentBox>

    <!-- 添加或修改冻结配置-->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="500px"
      append-to-body
      @close="resetForm('form')"
    >
      <el-form ref="form" :model="form" label-width="80px" :rules="rules">
        <el-form-item label="key" prop="key">
          <el-select
            v-model="form.key"
            placeholder="请选择key"
            clearable
            style="width: 100%"
            @change="handleChangeKey"
          >
            <el-option
              v-for="dict in dict.type.module_freeze_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="开关" prop="open">
          <el-switch
            v-model="form.open"
            :active-value="true"
            :inactive-value="false"
          ></el-switch>
        </el-form-item>
        <el-form-item label="描述" prop="name">
          <el-input
            v-model.number="form.name"
            placeholder="请输入描述"
            clearable
            disabled
          />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model.number="form.remark"
            placeholder="请输入备注"
            clearable
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm('form')">确 定</el-button>
        <el-button @click="resetForm('form')">取 消</el-button>
      </div>
    </el-dialog>
    <router-view></router-view>
  </div>
</template>

<script>
import { getSettingConfig, saveSettingConfig } from "@/api/public.js";
export default {
  dicts: ["module_freeze_type"],
  data() {
    return {
      type: '',
      orderList: [],
      // 是否显示弹出层
      open: false,
      // 弹出层标题
      title: "",
      // 遮罩层
      loading: true,
      form: {
        key: "",
        open: false,
        name: "",
        remark: ""
      },
      currentType: "",
      rules: {
        key: [{ required: true, message: "key不能为空", trigger: "blur" }],
        open: [{ required: true, message: "请选择开关", trigger: "change" }],
        name: [{ required: true, message: "描述不能为空", trigger: "blur" }],
        remark: [{ required: true, message: "备注不能为空", trigger: "blur" }],
      }
    };
  },
  mounted() {
    this.getModuleFreezeTypeList();
  },
  methods: {
    // 字典key改变, 描述也跟着改变
    handleChangeKey(val) {
      const target = this.dict.type.module_freeze_type.find(item => item.value === val)
      if (target) {
        this.form.name = target.label
      }
    },
    reset(formName) {
      this.$refs[formName].resetFields();
    },
    // 取消按钮
    resetForm(formName) {
      this.open = false;
      this.reset(formName);
    },
    // 获取冻结配置列表
    async getModuleFreezeTypeList() {
      try {
        const res = await getSettingConfig("MODULE_FREEZE_TYPE_SETTING");
        if (res.code === 200) {
          this.orderList = res.data;
          this.loading = false;
        }
      } catch (e) {
        console.log("请求失败");
      }
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        let flag = true;
        if (valid) {
          if (this.type === 'edit') {
            let data = [];
            data = this.orderList.map((item, index) => {
              if (item.key == this.currentType) {
                item = this.form;
              }
              return item;
            });
            saveSettingConfig("MODULE_FREEZE_TYPE_SETTING", data).then((res) => {
              if (res.code === 200) {
                this.$message({
                  message: "修改成功",
                  type: "success",
                });
                this.getModuleFreezeTypeList();
                this.open = false;
              }
            });
          } else {
            this.orderList.filter((item) => {
              if (item.key == this.form.key) {
                this.$modal.msgSuccess("不能重复");
                flag = false;
              }
            });
            if (flag) {
              const arr = [...this.orderList, this.form]
              saveSettingConfig(
                "MODULE_FREEZE_TYPE_SETTING",
                JSON.stringify(arr)
              ).then((res) => {
                if (res.code === 200) {
                  this.$message({
                    message: "保存成功",
                    type: "success",
                  });
                  this.getModuleFreezeTypeList();
                  this.open = false;
                }
              });
            }
          }
        }
      });
    },
    addBtn() {
      this.type = "add"
      this.open = true;
      this.title = "新增";
    },
    handleDelete(row) {
      let dataList = this.orderList.filter((item) => {
        return item.key != row.key;
      });
      saveSettingConfig("MODULE_FREEZE_TYPE_SETTING", JSON.stringify(dataList)).then(
        (res) => {
          if (res.code === 200) {
            this.$message({
              message: "删除成功",
              type: "success",
            });
            this.getModuleFreezeTypeList();
          }
        }
      );
    },
    handleChange(row) {
      this.type = "edit"
      this.form = JSON.parse(JSON.stringify(row));
      this.currentType = row.key;
      this.open = true;
      this.title = "修改";
    },
  },
};
</script>
