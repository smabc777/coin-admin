<template>
    <a-card>
        <commont></commont>

    </a-card>
</template>

<script>
import commont from './components/commont.vue'


export default {
    name: "Financing",
    components: {
        commont,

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
