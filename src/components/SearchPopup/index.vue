<template>
  <van-popup
    v-model:show="showPopup"
    position="bottom"
    :style="{ height: 'auto', width: '100%' }"
  >
    <TitleBar :title="title" @onClickLeft="onClickLeft" />
    <van-form label-width="130">
      <template v-for="formConfig in formConfigs" :key="formConfig.prop">
        <van-row>
          <FieldSelect
            v-if="formConfig.type === 'select'"
            v-model="form[formConfig.prop]"
            :fieldName="formConfig.prop"
            :readonly="false"
            :placeholder="'请输入' + formConfig.label"
            :label="formConfig.label"
            :columns="formConfig.columns"
          />
          <van-field
            v-else-if="formConfig.type === 'date'"
            v-model="form[formConfig.prop]"
            :label="formConfig.label"
            :placeholder="'请输入' + formConfig.label"
            :readonly="formConfig.readonly"
            :is-link="formConfig.isLink"
            @click="handleClickDate(formConfig.prop)"
          />
          <van-field
            v-else-if="formConfig.type === 'dateRange'"
            v-model="form[formConfig.prop]"
            :label="formConfig.label"
            :placeholder="'请输入' + formConfig.label"
            :readonly="formConfig.readonly"
            :is-link="formConfig.isLink"
            @click="handleClickDateRange(formConfig)"
          />
          <van-field
            v-else-if="formConfig.type === 'year'"
            v-model="form[formConfig.prop]"
            :label="formConfig.label"
            :placeholder="'请输入' + formConfig.label"
            :readonly="formConfig.readonly"
            :is-link="formConfig.isLink"
            right-icon="edit"
            @click="handleClickYear(formConfig)"
          />
          <van-field
            v-else-if="formConfig.type === 'popup'"
            v-model="form[formConfig.prop]"
            :label="formConfig.label"
            :placeholder="'请选择' + formConfig.label"
            :readonly="formConfig.readonly"
            :is-link="formConfig.isLink"
            right-icon="edit"
            @click="handleClickPopup(formConfig)"
          />
          <van-field
            v-else
            v-model="form[formConfig.prop]"
            :label="formConfig.label"
            :placeholder="'请输入' + formConfig.label"
            :readonly="formConfig.readonly"
            :is-link="formConfig.isLink"
          />
        </van-row>
      </template>
    </van-form>
    <div class="footer">
      <van-button
        color="#1fa2e8"
        type="primary"
        size="small"
        @click="handleSearch"
      >
        查找
      </van-button>

      <van-button
        type="danger"
        size="small"
        color="#e85452"
        @click="handleReset"
      >
        重置
      </van-button>
    </div>
  </van-popup>
  <DatetimePicker
    ref="datetimePickerRef"
    v-model="form[currentProp]"
    @handleConfirm="handleConfirm"
  />
  <van-calendar
    v-model:show="showCalendar"
    type="range"
    :min-date="minDate"
    allow-same-day
    @confirm="handleConfirmCalendar"
  />
  <DateYearPicker
    ref="dateYearPickerRef"
    v-model="form[currentYearProp]"
    @confirm="handleConfirmYear"
  />
</template>

<script>
  export default {
    name: 'SearchPopup',
  }
</script>

<script setup>
  import { ref, watch, onMounted, getCurrentInstance } from 'vue'
  import { clone } from 'lodash'
  import { dateFormat } from '@/utils/format'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    formConfigs: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: '',
    },
  })
  const emits = defineEmits([
    'update:modelValue',
    'handleSearch',
    'handleClickPopup',
  ])
  const instance = getCurrentInstance()
  const form = ref(props.modelValue)
  const backupForm = ref({})
  const showPopup = ref(false)
  const showPicker = ref(false)
  const showCalendar = ref(false)
  const datetimePickerRef = ref()
  const dateYearPickerRef = ref()
  const currentProp = ref()
  const currentFormConfig = ref()
  const currentYearProp = ref()
  const minDate = new Date(2024, 0, 1)

  const onClickLeft = () => {
    hide()
  }
  // 处理日期选择
  const handleClickDate = (prop) => {
    currentProp.value = prop
    datetimePickerRef.value.show()
  }

  // 处理日期范围选择
  const handleClickDateRange = (formConfig) => {
    currentFormConfig.value = formConfig
    showCalendar.value = true
  }

  // 处理年份选择
  const handleClickYear = (formConfig) => {
    currentYearProp.value = formConfig
    dateYearPickerRef.value.show()
  }

  // 处理弹窗选择
  const handleClickPopup = (formConfig) => {
    emits('handleClickPopup', formConfig)
  }

  // 日期确认
  const handleConfirm = (value) => {
    if (currentProp.value) {
      form.value[currentProp.value] = value
    }
  }

  // 日期范围确认
  const handleConfirmCalendar = (values) => {
    const [start, end] = [dateFormat(values[0]), dateFormat(values[1])]
    currentFormConfig.value.confirm(form.value, start, end, instance)
    showCalendar.value = false
  }

  // 年份确认
  const handleConfirmYear = (value) => {
    form.value[currentYearProp.value.prop] = value.split('年')[0]
  }

  const handleSearch = () => {
    emits('handleSearch')
    showPopup.value = false
  }

  const handleReset = () => {
    for (const key in form.value) {
      form.value[key] = backupForm.value[key]
    }
    emits('update:modelValue', form.value)
  }

  const setFormValue = (field, value) => {
    form.value[field] = value
    emits('update:modelValue', value)
  }

  const show = () => {
    showPopup.value = true
  }

  const hide = () => {
    showPopup.value = false
  }

  onMounted(() => {
    backupForm.value = clone(props.modelValue)
  })
  watch(
    () => form.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )

  defineExpose({ show, hide, setFormValue, showPicker })
</script>

<style scoped lang="less">
  .footer {
    margin: 0 17px 10px 17px;
    width: calc(100% - 34px);
    display: flex;
    justify-content: space-between;
    button {
      width: calc(50% - 5px);
      height: 27px;
    }
  }
  ::v-deep(.van-cell::after) {
    border: none;
  }
</style>
