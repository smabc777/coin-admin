<template>
  <a-card>
    <a-tabs default-active-key="1" @tabClick="gettabchange">
      <a-tab-pane key="1" tab="股票持仓单" forceRender>
        <div v-if="type == 1">
          <commont></commont>

        </div>
      </a-tab-pane>
      <a-tab-pane key="2" tab="股票平仓单" forceRender>
        <div v-if="type == 2">
          <commono></commono>
        </div>
      </a-tab-pane>

      <a-tab-pane key="3" tab="大宗持仓单" forceRender>
        <div v-if="type == 3">
          <dzOrder></dzOrder>
        </div>
      </a-tab-pane>
      <a-tab-pane key="4" tab="当前委托" forceRender>
        <div v-if="type == 4">
          <commonw></commonw>
        </div>
      </a-tab-pane>
      <a-tab-pane key="5" tab="历史委托" forceRender>
        <div v-if="type == 5">
          <commonl></commonl>
        </div>
      </a-tab-pane>

      <!--            <a-tab-pane key="4" tab="指数平仓单" forceRender>-->
      <!--                <indexFlat ref="indexFlat"></indexFlat>-->
      <!--            </a-tab-pane>-->
      <!-- <a-tab-pane key="5" tab="期货持仓单" forceRender>
                      <futuresHold ref="futuresHold"></futuresHold>
                  </a-tab-pane>
                  <a-tab-pane key="6" tab="期货平仓单" forceRender>
                      <futuresFlat ref="futuresFlat"></futuresFlat>
                  </a-tab-pane> -->
    </a-tabs>
  </a-card>
</template>

<script>
import commono from './components/commono.vue'
import commont from './components/commont.vue'
import commonw from './components/commonw.vue'
import commonl from './components/commonl.vue'


import dzOrder from '../stock/stockdzorder/index.vue'


export default {
  name: "Financing",
  components: {
    commono,
    commont,
    commonw,
    dzOrder,
    commonl

  },
  data() {
    return {
      type: 1,
    }
  },

  methods: {
    gettabchange(val) {
      this.type = val
    },
  }
}
</script>

<style lang="scss" scoped>
::v-deep .ant-tabs-nav-scroll {
  display: flex;
  justify-content: center;
}
</style>
