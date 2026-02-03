<template>
  <div class="detail-contact">
    <van-collapse
      class="contact-collapse"
      v-model="activeContractCollapse"
      accordion
      >
      <van-collapse-item
        v-for="(contactInfoItem, index) in formData.contactInfoItems"
        :title="setContactTitle(contactInfoItem)"
        :key="index"
      >
        <FieldSelect 
          v-model="contactInfoItem.type"
          fieldName="type"
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          label-width="68"
          label="分类"
          :columns="typeList"
        />
        <van-field 
          ref="lxrRef"
          v-model="contactInfoItem.lxr" 
          label="联系人" 
          :readonly="readonly"
          autofocus
          :right-icon="readonly ? '' : 'edit'"
          @click-right-icon="lxrRef.focus()"
        />
        <van-field 
          ref="phoneRef"
          v-model="contactInfoItem.phone" 
          label="电话" 
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          @click-right-icon="phoneRef.focus()"
        />
        <van-field 
          ref="faxRef"
          v-model="contactInfoItem.fax" 
          label="传真" 
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          @click-right-icon="faxRef.focus()"
        />
        <van-field 
          ref="idNoRef"
          v-model="contactInfoItem.idNo" 
          label="证件号" 
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          @click-right-icon="idNoRef.focus()"
        />
        <van-field 
          ref="carNoRef"
          v-model="contactInfoItem.carNo" 
          label="车号" 
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          @click-right-icon="carNoRef.focus()"
        />
        <van-field 
          ref="coNameRef"
          v-model="contactInfoItem.coName" 
          label="公司名称" 
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          @click-right-icon="coNameRef.focus()"
        />
        <van-field
          ref="addrRef"
          v-model="contactInfoItem.addr"
          label="地址"
          type="textarea"
          autosize
          rows="1"
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          @click-right-icon="addrRef.focus()"
        />
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: {},
    },
    readonly: {
      type: Boolean,
      default: false,
    },
  })

  const emit = defineEmits(['update:modelValue'])

  const formData = ref({ ...props.modelValue })
  const activeContractCollapse = ref(0)
  const typeList = [
    { value: 'W', label: '仓库' },
    { value: 'S', label: '卖方' },
    { value: 'B', label: '买方' },
    { value: 'L', label: '物流公司' },
  ]
  const lxrRef = ref(null) // 联系人
  const phoneRef = ref(null) // 电话
  const faxRef = ref(null) // 传真
  const idNoRef = ref(null) // 证件号
  const carNoRef = ref(null) // 车号
  const coNameRef = ref(null) // 公司名称
  const addrRef = ref(null) // 地址

  const setContactTitle = (contactInfoItem) => typeList.filter((item) => item.value === contactInfoItem.type)[0].label

  watch(() => formData.value, (newVal) => {
      emit('update:modelValue', newVal)
  }, { deep: true, immediate: true })

</script>

<style lang="less" scoped>
  .detail-contact {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: auto;
    height: calc(100% - 54.39px - 51.98px - 46px);
  }
</style>