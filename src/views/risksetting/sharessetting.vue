<template>
  <page-header-wrapper :loading="loading">
    <el-form ref="formData" :model="formData" :rules="loginFormRules">
      <!-- <el-card shadow="never" v-show="detailsByProduct.aStockDisplay">
        <div slot="header" class="clearfix">
          <span>A股时间设置</span>
        </div>
        <span slot="extra">填写规则请按照括号中的示例填写，":"统一为英文中的字符，提现时间为24小时制，请填写整数</span>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="上午开始交易时间（例：9:30:30）">
              <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBegin" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="上午结束交易时间（例：10:30）">
              <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEnd" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午开始交易时间（例：13:30）">
              <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBegin" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午结束交易时间（例：15:00）">
              <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEnd" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card shadow="never"
        v-show="this.detailsByProduct.krStockDisplay == 1 && ['galaxycap'].includes(_getConfig('_APP_ENV'))">
        <div slot="header" class="clearfix">
          <span>越股时间设置</span>
        </div>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="上午开始交易时间（例：9:30:30）">
              <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBeginKr" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="上午结束交易时间（例：10:30）">
              <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEndKr" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午开始交易时间（例：13:30）">
              <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBeginKr" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午结束交易时间（例：15:00）">
              <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEndKr" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card shadow="never"
        v-show="detailsByProduct.krStockDisplay && !['galaxycap'].includes(_getConfig('_APP_ENV'))">
        <div slot="header" class="clearfix">
          <span>韩股时间设置</span>
        </div>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="上午开始交易时间（例：9:30）">
              <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBeginKr" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="上午结束交易时间（例：10:30）">
              <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEndKr" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午开始交易时间（例：13:30）">
              <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBeginKr" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午结束交易时间（例：15:00）">
              <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEndKr" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card> -->
      <div v-if="detailsByProduct.US">
        <el-card shadow="never" v-if="detailsByProduct.US.isOpen">
          <div slot="header" class="clearfix">
            <span>美股时间设置</span>
          </div>
          <el-row class="form-row" :gutter="48">
            <el-col :span="8">
              <el-form-item label="上午开始交易时间（例：9:30）">
                <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBeginUs" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="上午结束交易时间（例：10:30）">
                <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEndUs" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="下午开始交易时间（例：13:30）">
                <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBeginUs" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="下午结束交易时间（例：15:00）">
                <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEndUs" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-card>
      </div>

      <div v-if="detailsByProduct.BR">
        <el-card shadow="never" v-if="detailsByProduct.BR.isOpen">
          <div slot="header" class="clearfix">
            <span>巴西时间设置</span>
          </div>

          <el-row class="form-row" :gutter="48">
            <el-col :span="8">
              <el-form-item label="上午开始交易时间（例：9:30）">
                <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBeginBr" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="上午结束交易时间（例：10:30）">
                <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEndBr" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="下午开始交易时间（例：13:30）">
                <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBeginBr" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="下午结束交易时间（例：15:00）">
                <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEndBr" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-card>
      </div>

      <!-- <el-card shadow="never" v-show="detailsByProduct.jpStockDisplay">
        <div slot="header" class="clearfix">
          <span>日股时间设置</span>
        </div>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="上午开始交易时间（例：9:30）">
              <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBeginJp" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="上午结束交易时间（例：10:30）">
              <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEndJp" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午开始交易时间（例：13:30）">
              <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBeginJp" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午结束交易时间（例：15:00）">
              <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEndJp" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card shadow="never" v-show="detailsByProduct.hkStockDisplay">
        <div slot="header" class="clearfix">
          <span>港股时间设置</span>
        </div>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="上午开始交易时间（例：9:30）">
              <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBeginHk" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="上午结束交易时间（例：10:30）">
              <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEndHk" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午开始交易时间（例：13:30）">
              <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBeginHk" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午结束交易时间（例：15:00）">
              <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEndHk" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <el-card shadow="never" v-show="detailsByProduct.inStockDisplay">
        <div slot="header" class="clearfix">
          <span>印度时间设置</span>
        </div>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="上午开始交易时间（例：9:30）">


              <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBeginIn" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="上午结束交易时间（例：10:30）">
              <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEndIn" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午开始交易时间（例：13:30）">
              <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBeginIn" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午结束交易时间（例：15:00）">
              <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEndIn" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card shadow="never" v-show="detailsByProduct.thbStockDisplay">
        <div slot="header" class="clearfix">
          <span>泰股时间设置</span>
        </div>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="上午开始交易时间（例：9:30）">


              <el-input placeholder="请输入上午开始交易时间" v-model="formData.transAmBeginThb" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="上午结束交易时间（例：10:30）">
              <el-input placeholder="请输入上午结束交易时间" v-model="formData.transAmEndThb" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午开始交易时间（例：13:30）">
              <el-input placeholder="请输入下午开始交易时间" v-model="formData.transPmBeginThb" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午结束交易时间（例：15:00）">
              <el-input placeholder="请输入下午结束交易时间" v-model="formData.transPmEndThb" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card> -->
      <!-- <a-card class="card" title="大宗交易设置" :bordered="false" :loading="loading">
                <el-row class="form-row" :gutter="48">
                    <el-col :span="8">
                        <el-form-item label="大宗交易开始交易时间（例：9:30）">
                            <el-input placeholder="请输入下午开始大宗交易"
                                     v-model="formData.transAmEnd"  v-decorator="['dzTransBegin', { rules: [{ required: true, message: '请输入大宗交易开始交易时间' }] }]"/>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="大宗交易结束交易时间（例：15:00）">
                            <el-input placeholder="请输入大宗交易结束交易时间"
                                     v-model="formData.transAmEnd"  v-decorator="['dzTransEnd', { rules: [{ required: true, message: '请输入大宗交易结束交易时间' }] }]"/>
                        </el-form-item>
                    </el-col>
                </el-row>

            </a-card> -->

      <!-- <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>费用设置</span>
        </div>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="提现开始时间（例：9:30:30）">
              <el-input placeholder="请输入提现开始时间" v-model="formData.withTimeBegin" />

            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="提现结束时间（例：18:30:30）">


              <el-input placeholder="请输入提现结束时间" v-model="formData.withTimeEnd" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card> -->

      <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>费用设置</span>
        </div>
        <span slot="extra">请按照括号中的示例填写</span>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="买入手续费（例:0.001）">
              <el-input placeholder="请输入买入手续费" v-model="formData.buyFee" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="卖出手续费（例:0.001）">
              <el-input placeholder="请输入卖出手续费" v-model="formData.sellFee" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="留仓费（例:0.001）">
              <el-input placeholder="请输入留仓费" v-model="formData.stayFee" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="印花税（例:0.001）">
              <el-input placeholder="请输入印花税" v-model="formData.dutyFee" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>购买设置</span>
        </div>
        <span slot="extra">请按照括号中的示例填写</span>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="最小购买金额（例:1000）">
              <el-input placeholder="请输入最小购买金额" v-model="formData.buyMinAmt" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="最大买入比例（例:0.8）">
              <el-input placeholder="请输入最大买入比例" v-model="formData.buyMaxAmtPercent" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="最小购买股数（例:5000）">
              <el-input placeholder="请输入最小购买股数" v-model="formData.buyMinNum" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="最大买入股数（例:1000000）">
              <el-input placeholder="请输入最大买入股数" v-model="formData.buyMaxNum" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="杠杆倍数（例:100/50/30）">
              <el-input placeholder="请输入杠杆倍数" v-model="formData.siteLever" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="买入多长时间内不能平仓/分钟（例:30）">
              <el-input-number placeholder="请输入时间" style="width: 100%" v-model="formData.cantSellTimes" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="VIP抢筹密钥">
              <el-input placeholder="请输入VIP抢筹密钥" v-model="formData.vipPassword" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="form-row" :gutter="48">
          <el-col :md="24" :lg="24" :sm="24">
            <el-form-item label="设置多少分钟内同一只股票不得下单多少次(同一用户)">
              <el-input-number placeholder="请输入分钟数" style="width: 300px" v-model="formData.buySameTimes" />
              分钟内同一只股票不得下单
              <el-input-number placeholder="请输入下单次数" style="width: 300px" v-model="formData.buySameNums" />
              次
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="form-row" :gutter="48">
          <el-col :md="24" :lg="24" :sm="24">
            <el-form-item label="设置多少分钟内交易手数不得超过多少手(同一用户)">
              <el-input-number placeholder="请输入分钟数" style="width: 300px" v-model="formData.buyNumTimes" />
              分钟内交易手数不得超过
              <el-input-number placeholder="请输入下单手数" style="width: 300px" v-model="formData.buyNumLots" />
              手
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="form-row" :gutter="48">
          <el-col :md="24" :lg="24" :sm="24">
            <el-form-item label="同一股票连续 x 天 内涨幅超过 y 不能买入(同一用户)">
              同一股票连续
              <el-input-number placeholder="请输入天数" style="width: 300px" v-model="formData.stockDays" />
              天 内涨幅超过
              <el-input-number placeholder="限制最高涨幅" style="width: 300px" v-model="formData.stockRate" />
              不能买入(同一用户)
            </el-form-item>
          </el-col>
        </el-row>
        <!-- <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="A股超过多少个点不能买入（例:7)">
              <el-input-number
                placeholder="请输入点数"
                style="width: 300px"
                v-model="formData.transAmEnd"  v-decorator="['creaseMaxPercent', { rules: [{ required: true, message: '请输入点数' }] }]"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="科创板超过多少个点不能买入（例:7)">
              <el-input-number
                placeholder="请输入点数"
                style="width: 300px"
                v-model="formData.transAmEnd"  v-decorator="['kcCreaseMaxPercent', { rules: [{ required: true, message: '请输入点数' }] }]"
              />
            </el-form-item>
          </el-col>
        </el-row> -->
      </el-card>


      <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>卖出设置</span>
        </div>
        <span slot="extra">请按照括号中的示例填写</span>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="大宗交易需持仓天数(5)">
              <el-input placeholder="大宗交易需持仓天数" v-model="formData.dzStayDays" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>强制平仓设置</span>
        </div>
        <span slot="extra">请按照括号中的示例填写,比例均采用小数来表示&nbsp;&nbsp;&nbsp;&nbsp;强制平仓线计算规则：可用资金 +
          （冻结保证金 * 强制平仓比例）</span>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="强制平仓比例（例:0.7）">
              <el-input placeholder="请输入强制平仓比例" v-model="formData.forceStopPercent" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="连续涨停强制平仓（例:0.2）">
              <el-input placeholder="请输入连续涨停强制平仓比例" v-model="formData.hightAndLow" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="最大留仓天数（例:15）">
              <el-input placeholder="请输入最大留仓天数" v-model="formData.stayMaxDays" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="强制平仓手续费（例:0.001）">
              <el-input placeholder="请输入强制平仓手续费" v-model="formData.forceStopFee" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="强制平仓提醒比例（例:0.5）">
              <el-input placeholder="请输入强制平仓提醒比例" v-model="formData.forceStopRemindRatio" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <!-- <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>充值提现设置</span>
        </div>
        <span slot="extra">请按照括号中的示例填写,比例均采用小数来表示</span>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="最小充值金额（例:1000）">
              <el-input placeholder="请输入最小充值金额" v-model="formData.chargeMinAmt" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="最大充值金额（例:1000）">
              <el-input placeholder="请输入最小充值金额" v-model="formData.chargeMaxAmt" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="最小提现金额（例:1000）">
              <el-input placeholder="请输入最小提现金额" v-model="formData.withMinAmt" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="最大提现金额（例:1000）">
              <el-input placeholder="请输入最小提现金额" v-model="formData.withMaxAmt" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="提现单笔手续费（例:5）">
              <el-input placeholder="请输入提现单笔手续费" v-model="formData.withFeeSingle" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="提现手续费百分比（例:0.005）">
              <el-input placeholder="请输入提现手续费百分比" v-model="formData.withFeePercent" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card> -->
      <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>跟单设置</span>
        </div>
        <span slot="extra">请按照括号中的示例填写,比例均采用小数来表示</span>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="固定金额（保证金使用上限）">
              <el-input placeholder="请输入最小充值金额" v-model="formData.fixedAmount" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="跟单比例（例：1-5）">
              <el-input placeholder="请输入最小提现金额" v-model="formData.withRatio" />
            </el-form-item>
          </el-col>

        </el-row>
      </el-card>
      <!-- <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>杠杆配置</span>
        </div>
        <el-row class="form-row" :gutter="48">
          <el-col :span="8">
            <el-form-item label="杠杆开关">
              <el-switch v-model="formData.leverDisplay"></el-switch>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="杠杆倍数">
              <el-input placeholder="请输入倍数" v-model="formData.lever" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card> -->
      <el-card shadow="never">
        <div slot="header" class="clearfix">
          <span>基金配置</span>
        </div>
        <el-row class="form-row" :gutter="48">

          <el-col :span="8">
            <el-form-item label="基金理财订单数量">
              <el-input placeholder="请输入基金理财订单数量" v-model="formData.financialOrderNum" />
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="手续费率">
              <el-input placeholder="请输入手续费率" v-model="formData.handlingFeeRate" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="分红费率">
              <el-input placeholder="请输入分红费率" v-model="formData.dividendFeeRate" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="亏损费率">
              <el-input placeholder="请输入亏损费率" v-model="formData.lossFeeRate" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

    </el-form>
    <div style="height: 100px;"></div>

    <div class="bottomfixed">
      <div style="float: right">
        <el-button type="primary" @click="OkaddUserdialog" :loading="addUserDialogloading"> 保存当前设置
        </el-button>
      </div>
    </div>
  </page-header-wrapper>
</template>
<script>
import { getSettingConfig, saveSettingConfig } from "@/api/public.js";

import pick from 'lodash.pick'

export default {
  name: 'Sharessetting',
  data() {
    return {
      loginFormRules: {
      },
      loading: false,
      formData: {
        buyFee: null,
        sellFee: null,
        stayFee: null,
        dutyFee: null,
        stayMaxDays: null,
        buyMinAmt: null,
        chargeMinAmt: null,
        buyMinNum: null,
        forceStopFee: null,
        buyMaxAmtPercent: null,
        forceStopPercent: null,
        hightAndLow: null,
        withMinAmt: null,
        creaseMaxPercent: null,
        buyMaxNum: null,
        withTimeBegin: null,
        withTimeEnd: null,
        transAmBegin: null,
        transAmEnd: null,
        transPmBegin: null,
        transPmEnd: null,
        transAmBeginUs: null,
        transAmEndUs: null,
        transPmBeginUs: null,
        transPmEndUs: null,
        transAmBeginHk: null,
        transAmEndHk: null,
        transPmBeginHk: null,
        transPmEndHk: null,
        transAmBeginJp: null,
        transAmEndJp: null,
        transPmBeginJp: null,
        transPmEndJp: null,
        transAmBeginKr: null,
        transAmEndKr: null,
        transPmBeginKr: null,
        transPmEndKr: null,
        transAmBeginIn: null,
        transAmEndIn: null,
        transPmBeginIn: null,
        transPmEndIn: null,
        withFeeSingle: null,
        withFeePercent: null,
        siteLever: null,
        buySameTimes: null,
        buySameNums: null,
        buyNumTimes: null,
        buyNumLots: null,
        cantSellTimes: null,
        kcCreaseMaxPercent: null,
        stockDays: null,
        stockRate: null,
        stockChaa: null,
        stockChab: null,
        stockChac: null,
        forceStopRemindRatio: null,
        cyCreaseMaxPercent: null,
        fallBuyDisplay: null,
        vipPassword: null,
        rechargeBankSwitch: null,
        rechargeWalletSwitch: null,
        dzTransBegin: null,
        dzTransEnd: null,
        dzStayDays: null,
        chargeMaxAmt: null,
        withMaxAmt: null,
        financialOrderNum: null,
        transAmBeginThb: null,
        transAmEndThb: null,
        transPmBeginThb: null,
        transPmEndThb: null,
        transAmBeginBr: null,
        transAmEndBr: null,
        transPmBeginBr: null,
        transPmEndBr: null,
        handlingFeeRate: null,
        dividendFeeRate: null,
        lossFeeRate: null
      },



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
      detailsByProduct: {},
      currentTab: {}
    }
  },
  mounted() {
    this.getProductSettinglist()
    this.getdetail();

  },
  methods: {

    OkaddUserdialog() {

      if (this.formData.buyMinNum < 1) return this.$message.error("购买股数必须大于等于1")
      this.addUserDialogloading = true
      this.loading = true
      this.formData.id = this.details.id

      saveSettingConfig("STOCK_SITE_SETTING",
        JSON.stringify(this.formData)).then((res) => {
          if (res.code == 200) {
            this.loading = false
            this.$message.success('设置成功')
            this.getdetail()
          } else {
            this.$message.error('设置失败')
          }
          this.addUserDialogloading = false
        })
      // }
    },
    async getdetail() {
      this.loading = true
      const res = await getSettingConfig("STOCK_SITE_SETTING");
      if (res.code === 200) {
        const result = res.data;
        this.formData = result;
        this.loading = false


      }
    },

    async getProductSettinglist() {
      let tempAllCoinPriceInfo = {}
      this.loading = true
      const res = await getSettingConfig("STOCK_AUTH_SETTING");
      if (res.code === 200) {
        this.detailsByProduct = Object.fromEntries(res.data.map(item => [item.type, item]));



        console.log(this.detailsByProduct, 'nnnnn77nnn');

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

.form {
  padding-bottom: 120px;
}
</style>
