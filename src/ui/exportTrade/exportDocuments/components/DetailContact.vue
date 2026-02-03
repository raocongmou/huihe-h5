<template>
  <div class="detail-contact">
    <van-collapse
      accordion
      v-model="contactInfoActiveIndex"
      v-if="formData.contactItems && formData.contactItems.length"
      >
      <van-collapse-item title="我方联系信息">
        <van-form>
          <van-field
            v-model="formData.contactItems[0].coName"
            readonly
            type="textarea"
            rows="1"
            autosize
            label="公司名称"
          />
          <van-field
            v-model="formData.contactItems[0].coAddr"
            readonly
            type="textarea"
            rows="1"
            autosize
            label="地址"
          />
          <van-field
            v-model="formData.contactItems[0].taxNo"
            readonly
            label="信用代码"
          />

          <van-field
            v-model="formData.contactItems[0].bankName"
            type="textarea"
            rows="1"
            autosize
            readonly
            label="收款银行"
          />

          <van-field
            v-model="formData.contactItems[0].bankaddr"
            type="textarea"
            rows="1"
            autosize
            readonly
            label="银行地址"
          />
          <van-field
            v-model="formData.contactItems[0].accountNo"
            readonly
            label="银行帐号"
          />
          <van-field
            v-model="formData.contactItems[0].swift"
            readonly
            label="SWIFT"
          />
        </van-form>
      </van-collapse-item>
      <van-collapse-item ref="clientContactRef" title="客户联系信息">
        <van-form>
          <van-field
            v-model="formData.contactItems[1].coName"
            readonly
            type="textarea"
            rows="1"
            autosize
            label="客户名称"
          />
          <van-field
            v-model="formData.contactItems[1].coAddr"
            readonly
            type="textarea"
            rows="1"
            autosize
            label="地址"
          />
          <van-field
            v-model="formData.contactItems[1].contact"
            readonly
            label="联系人"
          />

          <van-field
            v-model="formData.contactItems[1].country"
            readonly
            label="国家"
          />

          <van-field
            v-model="formData.contactItems[1].phone"
            readonly
            label="电话"
          />
          <van-field
            v-model="formData.contactItems[1].fax"
            readonly
            label="传真"
          />
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const contactInfoActiveIndex = ref(0)

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-contact {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px - 39.97px);
    overflow-y: scroll;
  }
</style>