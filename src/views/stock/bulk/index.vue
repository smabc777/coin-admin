<template>
  <page-header-wrapper>
    <a-card :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="12" :lg="6" :sm="12">
              <a-form-item label="产品名称">
                <a-input
                  v-model="queryParam.stockName"
                  placeholder="请输入关键词"
                />
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="6" :sm="12">
              <a-form-item label="Gid/Coin">
                <a-input
                  v-model="queryParam.stockGid"
                  placeholder="请输入关键词"
                />
              </a-form-item>
            </a-col>
            <a-col :md="12" :lg="12" :sm="12">
              <a-form-item>
                <a-button @click="getqueryParam" icon="redo"> 重置</a-button>
                <a-button
                  type="primary"
                  icon="search"
                  style="margin-left: 8px"
                  @click="
                    (queryParam.pageNo = 1), (pagination.current = 1), getlist()
                  "
                  >查询
                </a-button>
                <a-button
                  v-hasPermi="['stock:dz:create']"
                  type="primary"
                  icon="plus"
                  style="margin-left: 8px"
                  @click="adddata"
                >
                  添加大宗交易</a-button
                >
              </a-form-item>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card :bordered="false">
      <a-table
        bordered
        :loading="loading"
        :pagination="pagination"
        :columns="columns"
        :data-source="datalist"
        rowKey="id"
      >
        <span slot="realName" slot-scope="text, record">
          <template>
            <div>
              <span style="margin-right: 10px"
                >{{ record.realName }}({{ record.userId }})</span
              >
            </div>
          </template>
        </span>
        <span slot="stockType" slot-scope="text, record">
          <template>
            <div>
              <a-tag color="orange">
                {{
                  record.stockType == "BR"
                    ? "巴西股"
                    : record.stockType == "US"
                    ? "美股"
                    : "虚拟币"
                }}
              </a-tag>
            </div>
          </template>
        </span>

        <template slot="action" slot-scope="text, record">
          <a
            slot="action"
            href="javascript:;"
            v-hasPermi="['stock:dz:update']"
            @click="geteditStock(record)"
            >{{ "修改大宗交易" }}</a
          >
          <a-divider type="vertical" />
          <a
            slot="action"
            href="javascript:;"
            v-hasPermi="['stock:dz:delete']"
            @click="getdeleteStock(record)"
            >{{ "删除大宗交易" }}</a
          >
          <a-divider type="vertical" />
        </template>
      </a-table>
    </a-card>

    <a-modal
      :title="currentdetail ? '修改大宗交易' : '添加大宗交易'"
      :width="880"
      :visible="addUserdialog"
      :confirmLoading="addUserDialogloading"
      @ok="OkaddUserdialog"
      @cancel="CanceladdUserdialog"
    >
      <a-form>
        <a-row :gutter="48" v-for="(item, index) in listdata.list" :key="index">
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="交易密钥"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-input
                placeholder="请输入交易密钥"
                v-model="item.password"
                v-decorator="[
                  'password',
                  { rules: [{ message: '请输入交易密钥' }] },
                ]"
              />
            </a-form-item>
          </a-col>
          <a-col
            :md="10"
            :lg="10"
            :sm="10"
            v-if="!['cmmetrics'].includes(_getConfig('_APP_ENV'))"
          >
            <a-form-item
              label="折扣"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-input
                disabled
                placeholder="请输入折扣（例：0.8）"
                v-model="item.discount"
                v-decorator="[
                  'discount',
                  { rules: [{ required: true, message: '请输入折扣' }] },
                ]"
              />
            </a-form-item>
          </a-col>
          <a-col :md="2" :lg="2" :sm="2" style="padding-left: 0">
            <div style="display: flex; align-items: center">
              <a-button
                style="margin-right: 5px"
                @click="jia(index)"
                type="primary"
                shape="circle"
                icon="plus"
              />
              <a-button
                @click="jian(index)"
                type="primary"
                shape="circle"
                icon="minus"
              />
            </div>
          </a-col>
        </a-row>
        <a-row
          :gutter="48"
          v-if="['cmmetrics'].includes(_getConfig('_APP_ENV'))"
        >
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="价格"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-input placeholder="请输入价格" v-model="listdata.vipPrice" />
            </a-form-item>
          </a-col>
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="类型"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-select
                style="width: 12rem"
                v-model="listdata.type"
                placeholder="请选择状态"
              >
                <a-select-option :value="0"> 股票 </a-select-option>
                <a-select-option :value="1"> 虚拟币 </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="48">
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="Gid/Coin"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-input
                :disabled="currentdetail ? true : false"
                placeholder="请输入Gid/Coin"
                v-model="listdata.stockGid"
                v-decorator="[
                  'listdata.stockGid',
                  { rules: [{ required: true, message: '请输入Gid/Coin' }] },
                ]"
              />
            </a-form-item>
          </a-col>

          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="最小买入数量"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-input
                placeholder="请输入最小买入数量"
                v-model="listdata.stockNum"
                v-decorator="[
                  'stockNum',
                  {
                    rules: [
                      { required: true, message: '请输入最小买入数量' },
                      {
                        validator: (rule, value) => {
                          if (!value || /^\d*(\.\d{0,6})?$/.test(value)) {
                            return Promise.resolve();
                          }
                          return Promise.reject('最多输入6位小数');
                        },
                      },
                    ],
                  },
                ]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="48">
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="锁定状态"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-select
                style="width: 12rem"
                v-model="listdata.isLock"
                placeholder="请选择锁定状态"
              >
                <a-select-option :value="0"> 锁定 </a-select-option>
                <a-select-option :value="1"> 不锁定 </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="状态"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-select
                style="width: 12rem"
                v-model="listdata.isShow"
                placeholder="请选择状态"
              >
                <a-select-option :value="0"> 隐藏 </a-select-option>
                <a-select-option :value="1"> 显示 </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row :gutter="48">
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="开始日期"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-date-picker
                placeholder="请选择日期"
                style="width: 100%"
                @change="getstartDay"
                v-decorator="[
                  'startDay',
                  { rules: [{ required: true, message: '请填写开始日期' }] },
                ]"
                v-model="listdata.startDay"
              />
            </a-form-item>
          </a-col>
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="结束日期"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-date-picker
                placeholder="请选择日期"
                style="width: 100%"
                @change="getendDay"
                v-decorator="[
                  'endDay',
                  { rules: [{ required: true, message: '请填写结束日期' }] },
                ]"
                v-model="listdata.endDay"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="48">
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="开始时间"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-time-picker
                placeholder="请选择时间"
                v-model="listdata.startTime"
                show-time
                style="width: 100%"
                @change="getstartTime"
                v-decorator="[
                  'startTime',
                  { rules: [{ required: true, message: '请填写开始时间段' }] },
                ]"
                valueFormat="HH:mm:ss"
              >
              </a-time-picker>
            </a-form-item>
          </a-col>
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="结束时间"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-time-picker
                placeholder="请选择时间"
                v-model="listdata.endTime"
                show-time
                style="width: 100%"
                @change="getendTime"
                v-decorator="[
                  'endTime',
                  { rules: [{ required: true, message: '请填写结束时间段' }] },
                ]"
                valueFormat="HH:mm:ss"
              >
              </a-time-picker>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="48">
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="卖出起日期"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-date-picker
                placeholder="请填写卖出起日期"
                style="width: 100%"
                @change="getstartDay1"
                v-decorator="[
                  'startTradeDay',
                  { rules: [{ required: true, message: '请填写卖出起日期' }] },
                ]"
                v-model="listdata.startTradeDay"
              />
            </a-form-item>
          </a-col>
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="卖出止日期"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-date-picker
                placeholder="请填写卖出止日期"
                style="width: 100%"
                @change="getendDay1"
                v-decorator="[
                  'endTradeDay',
                  { rules: [{ required: true, message: '请填写卖出止日期' }] },
                ]"
                v-model="listdata.endTradeDay"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="48">
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="卖出开始时间"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-time-picker
                placeholder="请选择时间"
                v-model="listdata.startTrade"
                show-time
                style="width: 100%"
                @change="getstartTime1"
                v-decorator="[
                  'startTrade',
                  { rules: [{ required: true, message: '请填写开始时间段' }] },
                ]"
                valueFormat="HH:mm:ss"
              >
              </a-time-picker>
            </a-form-item>
          </a-col>
          <a-col :md="10" :lg="10" :sm="10">
            <a-form-item
              label="卖出结束时间"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
            >
              <a-time-picker
                placeholder="请选择时间"
                v-model="listdata.endTrade"
                show-time
                style="width: 100%"
                @change="getendTime1"
                v-decorator="[
                  'endTrade',
                  { rules: [{ required: true, message: '请填写结束时间段' }] },
                ]"
                valueFormat="HH:mm:ss"
              >
              </a-time-picker>
            </a-form-item>
          </a-col>
        </a-row>
        <!-- <a-row :gutter='48'>
                    <a-col :md='10' :lg='10' :sm='10'>
                        <a-form-item label='持仓时间限制' :labelCol='labelCol' :wrapperCol='wrapperCol'>
                            <a-input placeholder='请输入持仓时间限制' v-model='listdata.stayDay' type='number'
                                v-decorator="['listdata.stayDay', { rules: [{ required: true, message: '请输入持仓时间限制' }] }]" />
                        </a-form-item>
                    </a-col>
                </a-row> -->
        <!-- <a-row :gutter='48'>
                    <a-col :md='10' :lg='10' :sm='10'>
                        <a-form-item label='市场' :labelCol='labelCol' :wrapperCol='wrapperCol'>
                            <a-select placeholder='请选择市场' v-model='listdata.stockPlate'
                                v-decorator="['stockPlate', { rules: [{ required: true, message: '请选择新股模式' }] }]">
                                <a-select-option value='nse'>nse</a-select-option>
                                <a-select-option value='bse'>bse</a-select-option>
                            </a-select>
                        </a-form-item>
                    </a-col>
                </a-row> -->
      </a-form>
    </a-modal>
  </page-header-wrapper>
</template>

<script>
//   import { addByAdmin, deleteByAdmin, getDzListByAdmin, updateByAdmin } from '@/api/newshares'
import * as DzApi from "@/api/stock/stock/bulk";
import { _getConfig } from "@/utils/public";

import moment from "moment";
import { Modal } from "ant-design-vue";

export default {
  name: "Shares",
  data() {
    return {
      columns: [
        {
          title: "产品名称",
          dataIndex: "stockName",
          align: "center",
        },
        {
          title: "Gid/Coin",
          dataIndex: "stockGid",
          align: "center",
        },
        {
          title: "最小购买数量",
          dataIndex: "stockNum",
          align: "center",
        },
        // {
        //   title: '折扣',
        //   dataIndex: 'discount',
        //   align: 'center',
        // },
        {
          title: "类型",
          dataIndex: "stockType",
          align: "center",
          scopedSlots: { customRender: "stockType" },
        },
        // {
        //     title: '持仓时间限制',
        //     dataIndex: 'stayDay',
        //     align: 'center',
        //     scopedSlots: { customRender: 'stayDay' }
        // },
        {
          title: "开始时间",
          dataIndex: "startDay",
          align: "center",
          customRender: (text, row, index) => {
            return text ? moment(text).format("YYYY-MM-DD") : "- -";
          },
        },
        {
          title: "结束时间",
          dataIndex: "endDay",
          align: "center",
          customRender: (text, row, index) => {
            return text ? moment(text).format("YYYY-MM-DD") : "- -";
          },
        },
        {
          title: "开始时间段",
          dataIndex: "startTime",
          align: "center",
          customRender: (text, row, index) => {
            return text ? text : "- -";
          },
        },
        {
          title: "结束时间段",
          dataIndex: "endTime",
          align: "center",
          customRender: (text, row, index) => {
            return text ? text : "- -";
          },
        },
        {
          title: "操作",
          key: "action",
          align: "center",
          scopedSlots: { customRender: "action" },
        },
      ],
      // 表头
      pagination: {
        total: 0,
        current: 1,
        pageSize: 10, // 每页中显示10条数据
        showSizeChanger: true,
        pageSizeOptions: ["10", "20", "50", "100"], // 每页中显示的数据
        onShowSizeChange: (current, pageSize) =>
          this.onSizeChange(current, pageSize), // 改变每页数量时更新显示
        onChange: (page, pageSize) => this.onPageChange(page, pageSize), // 点击页码事件
        showTotal: (total) => `共有 ${total} 条数据`, // 分页中显示总的数据
      },
      loading: false,
      queryParam: {
        pageNo: 1,
        pageSize: 10,
        stockName: undefined,
        stockGid: undefined,
      },
      datalist: [],
      labelCol: {
        xs: { span: 9 },
        sm: { span: 9 },
        md: { span: 9 },
      },
      wrapperCol: {
        xs: { span: 14 },
        sm: { span: 14 },
        md: { span: 14 },
      },
      addUserform: this.$form.createForm(this),
      addUserdialog: false,
      addUserDialogloading: false,
      fields: [
        "stockCode",
        "stockNum",
        "password",
        "startDay",
        "endDay",
        "startTime",
        "stayDay",
        "endTime",
        "stockPlate",
      ],
      currentdetail: undefined,
      startTime: "",
      endTime: "",
      listdata: {
        vipPrice: undefined,
        stockGid: undefined,
        stockNum: undefined,
        list: [
          {
            password: "",
            discount: "",
          },
        ],
        startTime: "",
        endTime: "",
        stockPlate: "",
        isLock: 1,
        isShow: 1,
        type: 0,
      },
    };
  },

  created() {
    this.getlist();
  },
  methods: {
    adddata() {
      this.listdata = {
        stockGid: "",
        stockNum: undefined,
        list: [
          {
            password: "",
            discount: "",
          },
        ],
        startTime: undefined,
        startDay: undefined,
        endTime: undefined,
        endDay: undefined,
        // stayDay: '',
        // stockPlate: 'nse',
        startTradeDay: undefined,
        endTradeDay: undefined,
        startTrade: undefined,
        endTrade: undefined,
        isLock: 1,
        isShow: 1,
        type: 0,
      };
      console.log(this.listdata, "xsxs");
      this.addUserdialog = true;
      this.currentdetail = "";
    },
    jia(index) {
      console.log(index);
      if (this.listdata.list[0].password) {
        return;
      }
      if (this.listdata.list.length >= 10) return;
      let obj = {
        password: "",
        discount: "",
      };
      this.listdata.list.push(obj);
    },
    jian(index) {
      if (this.listdata.list.length <= 1) return;
      this.listdata.list.splice(index, 1);
    },
    getstartTime(date, dateString) {
      this.listdata.startTime = dateString;
    },
    getendTime(date, dateString) {
      this.listdata.endTime = dateString;
    },
    getstartDay(date, dateString) {
      this.listdata.startDay = dateString;
    },
    getendDay(date, dateString) {
      this.listdata.endDay = dateString;
    },
    getstartTime1(date, dateString) {
      this.listdata.startTrade = dateString;
    },
    getendTime1(date, dateString) {
      this.listdata.endTrade = dateString;
    },
    getstartDay1(date, dateString) {
      this.listdata.startTradeDay = dateString;
    },
    getendDay1(date, dateString) {
      this.listdata.endTradeDay = dateString;
    },
    getdeleteStock(val) {
      var that = this;
      Modal.confirm({
        title: "提示",
        content: "确认删除该大宗股票吗？此操作不可恢复！",
        onOk() {
          DzApi.deleteDz(val.id).then((res) => {
            if (res.code == 200) {
              that.$message.success("删除成功");
              that.getinit();
            } else {
              that.$message.error("删除失败");
            }
          });
        },
        onCancel() {
          console.log("Cancel");
        },
      });
    },
    geteditStock(val) {
      console.log(val, "xsxs");
      this.currentdetail = val;
      this.addUserdialog = true;

      this.listdata = val;
      // this.listdata.stockNum = val.stockNum
      // this.listdata.endTime = val.endTime
      // this.listdata.startTime = val.startTime
      // this.listdata.stockPlate = val.stockPlate
      // this.listdata.
      console.log(this.listdata.startTime);
    },
    CanceladdUserdialog() {
      this.addUserdialog = false;
      // const form = this.$refs.addUserform.form
      // form.resetFields()
    },
    OkaddUserdialog() {
      if (
        !this.listdata.list[0].discount &&
        !["cmmetrics"].includes(_getConfig("_APP_ENV"))
      ) {
        return this.$message.error("折扣不能为空");
      }
      if (
        !this.listdata.vipPrice &&
        ["cmmetrics"].includes(_getConfig("_APP_ENV"))
      ) {
        return this.$message.error("请设置价格");
      }
      if (!/^\d*(\.\d{0,6})?$/.test(this.listdata.stockNum)) {
        return this.$message.error("最小买入数量最多输入6位小数");
      }
      if (!this.listdata.stockNum) {
        return this.$message.error("参数不能为空");
      }
      if (
        !this.listdata.startTime ||
        !this.listdata.endTime ||
        !this.listdata.startTradeDay ||
        !this.listdata.endTradeDay
      ) {
        return this.$message.error("时间段不能为空");
      }

      if (
        !this.listdata.startDay ||
        !this.listdata.endDay ||
        !this.listdata.startTrade ||
        !this.listdata.endTrade
      ) {
        return this.$message.error("时间不能为空");
      }

      this.addUserDialogloading = true;
      if (this.currentdetail != "") {
        this.listdata.stockGid = this.currentdetail.stockGid;
        DzApi.updateDz(JSON.stringify(this.listdata)).then((res) => {
          if (res.code == 200) {
            this.addUserdialog = false;
            this.$message.success("修改成功");
            this.getlist();
          } else {
            this.$message.error("修改失败");
          }
        });
      } else {
        if (this.listdata.stockGid == "") {
          return this.$message.error("Gid/Coin不能为空");
        }
        DzApi.createDz(JSON.stringify(this.listdata)).then((res) => {
          console.log(res, "sssss");
          if (res.code == 200) {
            this.addUserdialog = false;
            this.$message.success("添加成功");
            this.getinit();
          } else {
            this.$message.error("添加失败");
          }
        });
      }
      this.addUserDialogloading = false;
    },
    getqueryParam() {
      this.queryParam = {
        pageNo: 1,
        pageSize: 10,
        stockName: undefined,
        stockGid: undefined,
      };

      this.getlist();
    },
    getinit() {
      this.getqueryParam();
      this.pagination.current = 1;
      this.getlist();
    },
    getlist() {
      this.loading = true;
      DzApi.getDzPage(this.queryParam).then((res) => {
        this.datalist = res.data.list;
        this.pagination.total = res.data.total;
        this.loading = false;
      });
    },
    onPageChange(page, pageSize) {
      this.queryParam.pageNo = page;
      this.pagination.current = page;
      this.getlist();
    },
    onSizeChange(current, pageSize) {
      this.queryParam.pageNo = current;
      this.pagination.current = page;
      this.queryParam.pageSize = pageSize;
      this.getlist();
    },
  },
};
</script>
