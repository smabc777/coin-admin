<template>
  <div>
    <el-form ref="loginForm" :model="loginForm" :rules="loginFormRules">
      <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>巴西股</span>
        </div>
        <el-form-item label="巴西交易">
          <el-switch v-model="loginForm.inStockDisplay"></el-switch>
        </el-form-item>
      </el-card>
      <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>美股</span>
        </div>
        <el-form-item label="美股交易">
          <el-switch v-model="loginForm.usStockDisplay"></el-switch>
        </el-form-item>
      </el-card>
      <!-- <el-row :gutter="12">
        <el-col :span="8">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>越股</span>
            </div>
            <el-form-item label="越股交易">
              <el-switch v-model="loginForm.krStockDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>韩股</span>
            </div>
            <el-form-item label="韩股交易">
              <el-switch v-model="loginForm.krStockDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>港股</span>
            </div>
            <el-form-item label="港股交易">
              <el-switch v-model="loginForm.hkStockDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>美股</span>
            </div>
            <el-form-item label="美股交易">
              <el-switch v-model="loginForm.usStockDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>日股</span>
            </div>
            <el-form-item label="日股交易">
              <el-switch v-model="loginForm.jpStockDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>印度股</span>
            </div>
            <el-form-item label="印股交易">
              <el-switch v-model="loginForm.inStockDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>泰股</span>
            </div>
            <el-form-item label="泰股交易">
              <el-switch v-model="loginForm.thbStockDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>A股</span>
            </div>
            <div class="flex">
              <el-form-item label="股票交易">
                <el-switch v-model="loginForm.aStockDisplay"></el-switch>
              </el-form-item>
              <el-form-item label="融资融券交易">
                <el-switch v-model="loginForm.stockDisplay"></el-switch>
              </el-form-item>
              <el-form-item label="科创板交易">
                <el-switch v-model="loginForm.kcStockDisplay"></el-switch>
              </el-form-item>
              <el-form-item label="指数交易">
                <el-switch v-model="loginForm.indexDisplay"></el-switch>
              </el-form-item>
            </div>
          </el-card>
        </el-col>
      </el-row> -->
      <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>用户实名认证</span>
            </div>
            <el-form-item label="实名认证">
              <el-switch v-model="loginForm.realNameDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>大宗交易</span>
            </div>
            <div class="flex">
              <el-form-item label="大宗交易审核开关">
                <el-switch v-model="loginForm.dzDisplay"></el-switch>
              </el-form-item>
              <el-form-item label="用户大宗交易权限">
                <el-switch v-model="loginForm.dzTransAuth"></el-switch>
              </el-form-item>
              <el-form-item label="大宗订单限制">
                <el-input style="width: 120px;" type="number" v-model="loginForm.dzOrderLimit"></el-input>

              </el-form-item>
            </div>
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>新股配置</span>
            </div>
            <el-form-item label="单支新股限制">
              <el-input style="width: 120px;" type="number" v-model="loginForm.singleNewLimit"></el-input>
            </el-form-item>
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span> 汇率配置 </span>
            </div>
            <div style="display: flex;align-items: center;">
              <el-form-item label="USDT">
                <el-input type="number" v-model="loginForm.usdRate"></el-input>
              </el-form-item>
              <div style="margin: 10px 15px 0;">
                &nbsp; ≈ &nbsp;
              </div>
              <el-form-item label="BRL">
                <el-input type="number" v-model="loginForm.brlRate"></el-input>
              </el-form-item>
            </div>
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span> 邀请码开关 </span>
            </div>
            <div style="display: flex;align-items: center;">
              <el-form-item label="邀请码开关">
                <el-switch v-model="loginForm.invitationDisplay"></el-switch>
              </el-form-item>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>节假日限制开关</span>
            </div>
            <div class="flex">
              <el-form-item label="节假日限制开关">
                <el-switch v-model="loginForm.holidayDisplay"></el-switch>
              </el-form-item>
              <el-form-item label="提现节假日限制开关">
                <el-switch v-model="loginForm.withdrawHolidayDisplay"></el-switch>
              </el-form-item>

            </div>
          </el-card>
        </el-col>
      </el-row>
      <!-- <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>股票是否可以购买</span>
            </div>
            <el-form-item label="股票是否可以购买">
              <el-switch v-model="loginForm.buySellDisplay"></el-switch>

            </el-form-item>
          </el-card>
        </el-col>
      </el-row> -->
      <!-- <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>注册验证码开关</span>
            </div>
            <el-form-item label="注册验证码开关">
              <el-switch v-model="loginForm.registerDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
      </el-row> -->
      <!-- <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>谷歌验证开关</span>
            </div>
            <el-form-item label="注册验证码开关">
              <el-switch v-model="loginForm.googleDisplay"></el-switch>
            </el-form-item>
          </el-card>
        </el-col>
      </el-row> -->
      <el-row :gutter="24">
        <el-col :span="24">
          <el-card shadow="never">
            <div slot="header" class="clearfix">
              <span>信用额度类型</span>
            </div>
            <el-form-item label="注册验证码开关">
              <el-select v-model="loginForm.dzCreditType" placeholder="请选择信用额度类型">
                <el-option label="用户资产" :value="1">
                </el-option>
                <el-option label="充值总额" :value="2">
                </el-option>
                <el-option label="可用资金" :value="3">
                </el-option>
              </el-select>
            </el-form-item>
          </el-card>
        </el-col>
      </el-row>

    </el-form>
    <div style="height: 100px;"></div>
    <div class="bottomfixed">
      <div style="float: right">
        <el-button type="primary" @click="submitMosaicForm('mosaicForm')" :loading="addUserDialogloading"> 保存当前设置
        </el-button>
      </div>
    </div>
  </div>
</template>
<script>
import { getProductSetting, productupdate } from '@/api/risksetting'
import { getSettingConfig, saveSettingConfig, Restart } from "@/api/public.js";

import pick from 'lodash.pick'

export default {
  name: 'Productsetting',
  data() {
    return {
      loginForm:
      {
        usdRate: null,
        brlRate: null,
        krStockDisplay: null,
        aStockDisplay: null,
        stockDisplay: null,
        kcStockDisplay: null,
        indexDisplay: null,
        hkStockDisplay: null,
        usStockDisplay: null,
        jpStockDisplay: null,
        inStockDisplay: null,
        thbStockDisplay: null,
        realNameDisplay: null,
        dzDisplay: null,
        dzTransAuth: null,
        dzOrderLimit: null,
        singleNewLimit: null,
        holidayDisplay: null,
        withdrawHolidayDisplay: null,
        buySellDisplay: null,
        registerDisplay: null,
        id: null,
        futuresDisplay: null,
        fundsDisplay: null,
        delayDisplay: null,
        expandDisplay: null,
        marginDisplay: null,
        endDisplay: null,
        invitationDisplay: null
      },
      loginFormRules: {
      },

      loading: false,

      labelCol: {
        xs: { span: 10 },
        sm: { span: 10 },
        md: { span: 10 },
      },
      wrapperCol: {
        xs: { span: 14 },
        sm: { span: 14 },
        md: { span: 14 },
      },
      addUserDialogloading: false,
      details: {},
    }
  },
  mounted() {
    this.getdetail()
  },
  methods: {
    submitMosaicForm(formName) {
      saveSettingConfig(
        "STOCK_PRODUCT_SETTING",
        JSON.stringify(this.loginForm)
      ).then((res) => {
        if (res.code === 200) {
          this.$message({
            message: "保存成功",
            type: "success",
          });
          this.getdetail()
        }
      });

    },

    async getdetail() {
      this.loading = true

      const res = await getSettingConfig("STOCK_PRODUCT_SETTING");
      if (res.code === 200) {
        const result = res.data;
        this.loginForm = result;
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.bottomfixed {
  position: fixed;
  right: 0;
  bottom: 0;
  z-index: 9;
  width: 100%;
  height: 56px;
  padding: 0 24px;
  line-height: 56px;
  background: #fff;
  border-top: 1px solid #e8e8e8;
}

.card {
  margin-bottom: 24px;
}

::v-deep .ant-pro-global-footer {
  margin: 0 0 48px 0 !important;
}

.popover-wrapper {
  :deep(.antd-pro-pages-forms-style-errorPopover .ant-popover-inner-content) {
    min-width: 256px;
    max-height: 290px;
    padding: 0;
    overflow: auto;
  }
}

.antd-pro-pages-forms-style-errorIcon {
  user-select: none;
  margin-right: 24px;
  color: #f5222d;
  cursor: pointer;

  i {
    margin-right: 4px;
  }
}

.antd-pro-pages-forms-style-errorListItem {
  padding: 8px 16px;
  list-style: none;
  border-bottom: 1px solid #e8e8e8;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: #e6f7ff;
  }

  .antd-pro-pages-forms-style-errorIcon {
    float: left;
    margin-top: 4px;
    margin-right: 12px;
    padding-bottom: 22px;
    color: #f5222d;
  }

  .antd-pro-pages-forms-style-errorField {
    margin-top: 2px;
    color: rgba(0, 0, 0, 0.45);
    font-size: 12px;
  }
}

.flex {
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  ::v-deep .el-form-item {
    margin-right: 160px;
  }
}
</style>
