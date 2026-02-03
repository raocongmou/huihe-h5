<template>
  <van-popup 
    v-model:show="showPopup"
    position="bottom"
    style="width: 100%; height: 30%;"
  >
    <van-form ref="formRef" :show-error="true">
      <FieldSelect 
        v-model="form.cfmTitle"
        fieldName="cfmTitle"
        required
        :readonly="false"
        :right-icon="readonly ? '' : 'edit'"
        label-width="60"
        label="结算方式"
        :columns="cfmTitleList"
        :rules="rules"
      />
      <template v-if="showFormItem">
        <template v-for="formItem in formItems" :key="formItem.value">
          <van-field
            v-model="form[formItem.value]"
            label-width="60"
            :readonly="formItem.readonly"
            :label="formItem.label"
            :rules="formItem.rules"
            type="number"
            @change="(e) => formItem.change(e)"
          />
        </template>
        <van-field
          v-model="getRefValue"
          readonly
          label-width="105"
          label="结算方式对照"
        />
      </template>
      <div style="position: absolute; bottom: 0; width: 100%; display: flex;">
        <van-button type="warning" size="small" block @click="showPopup = false">取消</van-button>
        <van-button type="primary" size="small" block @click="handleConfirm">确认</van-button>
      </div>
    </van-form>
  </van-popup>
</template>

<script setup>
  import { ref, computed, watch, reactive, toRaw } from 'vue'

  const emits = defineEmits(['confirm'])
  const form = ref({
    cfmTitle: '', // 结算方式
    yhcd: null,
    dh: null,
  })
  const formRef = ref()
  const showPopup = ref(false)
  const showFormItem = ref(false)
  const cfmTitleList = reactive([
    { 
      value: '银行承兑', 
      label: '银行承兑', 
    },
    { 
      value: '电汇', 
      label: '电汇',
    },
    { 
      value: '银行承兑{{银行承兑}}%+电汇{{电汇}}%', 
      label: '银行承兑{{银行承兑}}%+电汇{{电汇}}%',
    },
  ])
  const validateNumber = (str) => {
    return new RegExp('(^(\\d|[1-9]\\d)(\\.\\d{1,2})?$)|(^100$)').test(str)
  }
  let formItems = reactive([
    { 
      value: 'yhcd', 
      label: '银行承兑',
      change: (e) => {
        form.value.dh = Number(100 - e.target.value)
      },
      rules: [
        { required: true, message: '请输入银行承兑', trigger: 'onBlur' },
        { 
          validator: (value) => {
            if (!validateNumber(value)) {
              return false
            } else {
              return true
            }
          }, 
          message: '请输入0-100的自然数,最多两位小数',
          trigger: 'onBlur' 
        },
      ]
    },
    { 
      value: 'dh', 
      label: '电汇', 
      readonly: true,
    },
  ])

  const getRefValue = computed(() => {
    let realValue = ''
    if(form.value.cfmTitle !== cfmTitleList[2].value) {
      realValue = form.value.cfmTitle
    } else {
      realValue = cfmTitleList[2].value.replaceAll('{{银行承兑}}', form.value.yhcd !== null ? form.value.yhcd : '').replaceAll('{{电汇}}', form.value.dh !== null ? form.value.dh : '')
    }
    return realValue
  })
  const rules = ref([{ required: true, message: '请选择结算方式', trigger: ['onChange', 'onBlur', 'onSubmit'] }])

  const show = () => {
    showPopup.value = true
  }

  const hide = () => {
    showPopup.value = false
  }

  const handleConfirm = () => {
    formRef.value.validate().then(async() => {
      emits('confirm', toRaw(getRefValue))
      showPopup.value = false
    })
  }

  watch(() => form.value.cfmTitle, (val) => {
    if(val === cfmTitleList[2].value) {
      showFormItem.value = true
    } else {
      showFormItem.value = false
    }
  }, { immediate: true, deep: true })
  
  defineExpose({ show, hide })
</script>
