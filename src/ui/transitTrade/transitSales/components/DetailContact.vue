<template>
  <div class="detail-contact">
    <van-collapse
      accordion
      v-model="contactInfoActiveIndex"
      > 
      <van-collapse-item title="我方联系信息">
        <van-form>
          <template v-for="item in ContactModel.buyerContact" :key="item.prop">
            <van-field 
              v-if="item.type === 'textarea'"
              v-model="formData.contactItems[0][item.prop]"
              label-width="68"
              :label="item.label"
              readonly
              type="textarea"
              autosize
              rows="1"
            />
            <van-field 
              v-else
              v-model="formData.contactItems[0][item.prop]"
              label-width="68"
              :label="item.label"
              readonly
            />
          </template>
        </van-form>
      </van-collapse-item>
      <van-collapse-item title="客户联系信息">
        <van-form>
          <template v-for="item in ContactModel.sellerContact" :key="item.prop">
            <van-field 
              v-if="item.type === 'textarea'"
              v-model="formData.contactItems[1][item.prop]"
              label-width="68"
              :label="item.label"
              readonly
              type="textarea"
              autosize
              rows="1"
            />
            <van-field 
              v-else
              v-model="formData.contactItems[1][item.prop]"
              label-width="68"
              :label="item.label"
              readonly
            />
          </template>
        </van-form>
      </van-collapse-item>
      <van-collapse-item title="供应公司联系信息">
        <van-form>
          <template v-for="item in ContactModel.supplyCompanyContact" :key="item.prop">
            <van-field 
              v-if="item.type === 'textarea'"
              v-model="formData.contactItems[2][item.prop]"
              label-width="68"
              :label="item.label"
              readonly
              type="textarea"
              autosize
              rows="1"
            />
            <van-field 
              v-else
              v-model="formData.contactItems[2][item.prop]"
              label-width="68"
              :label="item.label"
              readonly
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { ContactModel } from '../model'

  const props = defineProps({
    modelValue: {
      type: Object,
    },
  })

  const contactInfoActiveIndex = ref(1)
  const emit = defineEmits(['update:modelValue'])

  const formData = ref({ ...props.modelValue })

  watch(
    () => formData.value,
    (newVal) => {
      emit('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )

</script>

<style lang="less" scoped>
  .detail-contact {
    height: calc(100vh - 39.97px - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>