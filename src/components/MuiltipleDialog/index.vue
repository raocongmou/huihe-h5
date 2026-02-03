<template>
  <van-popup
    v-model:show="showPopup"
    position="bottom"
    :style="{ height: '24%', width: '100%' }"
    round
  >
    <!-- 取消和确定按钮 -->
    <div
      style="
        display: flex;
        font-size: 16px;
        margin: 5px 10px 20px 10px;
        justify-content: space-between;
      "
    >
      <span @click="hide">取消</span>
      <span>{{ title }}</span>
      <span style="color: #409eff" @click="confirm">确定</span>
    </div>
    <van-checkbox-group v-model="checked">
      <van-cell-group inset>
        <van-cell
          v-for="(item, index) in options"
          clickable
          :key="item.value"
          :title="item.label"
          @click="toggle(index)"
        >
          <template #right-icon>
            <van-checkbox
              :name="item.value"
              :ref="(el) => (checkboxRefs[index] = el)"
              @click.stop
            />
          </template>
        </van-cell>
      </van-cell-group>
    </van-checkbox-group>
  </van-popup>
</template>

<script>
  export default {
    name: 'MuiltipleDialog',
  }
</script>

<script setup>
  import { Notify } from 'vant'
  import { ref, onBeforeUpdate, nextTick } from 'vue'

  const emits = defineEmits(['confirm'])
  const props = defineProps({
    options: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: '',
    },
  })
  const showPopup = ref(false)
  const checked = ref([])
  const checkboxRefs = ref([])
  const toggle = (index) => {
    nextTick(() => {
      checkboxRefs.value[index].toggle()
    })
  }

  onBeforeUpdate(() => {
    checkboxRefs.value = []
  })

  const confirm = () => {
    if (checked.value.length === 0) {
      Notify({ type: 'danger', message: '请选择数据' })
      return
    }
    emits('confirm', checked.value)
    showPopup.value = false
  }

  const show = (options) => {
    checked.value = []
    props.options.forEach((item) => {
      if (options.includes(item.value)) {
        checked.value.push(item.value)
      }
    })
    showPopup.value = true
  }

  const hide = () => {
    showPopup.value = false
  }

  defineExpose({
    show,
    hide,
  })
</script>

<style lang="scss" scoped></style>
