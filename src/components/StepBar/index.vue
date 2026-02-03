<template>
  <van-steps
    :active="active"
    active-color="#01b3ef"
    inactive-color="#dce1e5"
    @click-step="clickStep"
    :space="100"
  >
    <template v-for="step in steps" :key="step">
      <van-step>{{ step }}</van-step>
    </template>
  </van-steps>
</template>

<script>
  export default {
    name: 'StepBar',
  }
</script>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: String,
    steps: {
      type: Array,
      default: () => [],
    },
  })

  const emit = defineEmits(['update:modelValue'])
  const active = ref(props.modelValue)

  const clickStep = (val) => {
    active.value = val
    emit('update:modelValue', val)
  }

  watch(
    () => active.value,
    (val) => {
      emit('update:modelValue', val)
    },
    { immediate: true }
  )
</script>
