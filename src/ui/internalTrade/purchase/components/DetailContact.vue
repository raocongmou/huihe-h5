<template>
  <div :class="[btnCancelShow ? 'actives' : '', 'detail-contact']">
    <van-collapse accordion v-model="contactInfoActiveIndex">
      <!-- B是我方联系信息 -->
      <van-collapse-item title="我方联系信息">
        <van-form>
          <van-field
            :ref="(el) => setBCoNameRefMap(el, 'bCoNameRef' + index)"
            label-width="34"
            v-model="formData.contactItems[0].coName"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="买方"
            @click-right-icon="bCoNameRefs['bCoNameRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBAddrRefMap(el, 'bAddrRef' + index)"
            label-width="34"
            v-model="formData.contactItems[0].addr"
            :readonly="readonly"
            label="地址"
            :right-icon="readonly ? '' : 'edit'"
            type="textarea"
            autosize
            rows="1"
            @click-right-icon="bAddrRefs['bAddrRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBDeptNameRefMap(el, 'bDeptNameRef' + index)"
            label-width="34"
            v-model="formData.contactItems[0].deptName"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="部门"
            @click-right-icon="bDeptNameRefs['bDeptNameRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBStateRefMap(el, 'bStateRef' + index)"
            label-width="34"
            v-model="formData.contactItems[0].state"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="省"
            @click-right-icon="bStateRefs['bStateRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBCityRefMap(el, 'bCityRef' + index)"
            label-width="51"
            v-model="formData.contactItems[0].city"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="市"
            @click-right-icon="bCityRefs['bCityRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBPhoneRefMap(el, 'bPhoneRef' + index)"
            label-width="34"
            v-model="formData.contactItems[0].phone"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="电话"
            @click-right-icon="bPhoneRefs['bPhoneRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBFaxRefMap(el, 'bFaxRef' + index)"
            label-width="68"
            v-model="formData.contactItems[0].fax"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="传真"
            @click-right-icon="bFaxRefs['bFaxRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBZipCodeRefMap(el, 'bZipCodeRef' + index)"
            label-width="68"
            v-model="formData.contactItems[0].zipCode"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="邮政编码"
            @click-right-icon="bZipCodeRefs['bZipCodeRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBContactRefMap(el, 'bContactRef' + index)"
            label-width="51"
            v-model="formData.contactItems[0].contact"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="联系人"
            @click-right-icon="bContactRefs['bContactRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBTitleRefMap(el, 'bTitleRef' + index)"
            label-width="51"
            v-model="formData.contactItems[0].title"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="职务"
            @click-right-icon="bTitleRefs['bTitleRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setBEmailRefMap(el, 'bEmailRef' + index)"
            label-width="68"
            v-model="formData.contactItems[0].email"
            :readonly="readonly"
            label="E-mail"
            :right-icon="readonly ? '' : 'edit'"
            @click-right-icon="bEmailRefs['bEmailRef' + index].focus()"
          />
        </van-form>
      </van-collapse-item>
      <van-collapse-item title="供应商联系信息">
        <van-form>
          <van-field
            :ref="(el) => setCoNameRefMap(el, 'coNameRef' + index)"
            label-width="34"
            v-model="formData.contactItems[1].coName"
            :readonly="readonly"
            label="卖方"
            :right-icon="readonly ? '' : 'edit'"
            @click-right-icon="coNameRefs['coNameRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setAddrRefMap(el, 'addrRef' + index)"
            label-width="34"
            v-model="formData.contactItems[1].addr"
            :readonly="readonly"
            label="地址"
            :right-icon="readonly ? '' : 'edit'"
            type="textarea"
            autosize
            rows="1"
            @click-right-icon="addrRefs['addrRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setStateRefMap(el, 'stateRef' + index)"
            label-width="34"
            v-model="formData.contactItems[1].state"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="省"
            @click-right-icon="stateRefs['stateRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setCityRefMap(el, 'cityRef' + index)"
            label-width="51"
            v-model="formData.contactItems[1].city"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="市"
            @click-right-icon="cityRefs['cityRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setPhoneRefMap(el, 'phoneRef' + index)"
            label-width="34"
            v-model="formData.contactItems[1].phone"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="电话"
            @click-right-icon="phoneRefs['phoneRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setFaxRefMap(el, 'faxRef' + index)"
            label-width="68"
            v-model="formData.contactItems[1].fax"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="传真"
            @click-right-icon="faxRefs['faxRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setZipCodeRefMap(el, 'zipCodeRef' + index)"
            label-width="68"
            v-model="formData.contactItems[1].zipCode"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="邮政编码"
            @click-right-icon="zipCodeRefs['zipCodeRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setContactRefMap(el, 'contactRef' + index)"
            label-width="51"
            v-model="formData.contactItems[1].contact"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="联系人"
            @click-right-icon="contactRefs['contactRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setTitleRefMap(el, 'titleRef' + index)"
            label-width="51"
            v-model="formData.contactItems[1].title"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="职务"
            @click-right-icon="titleRefs['titleRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setEmailRefMap(el, 'emailRef' + index)"
            label-width="68"
            v-model="formData.contactItems[1].email"
            :readonly="readonly"
            label="E-mail"
            :right-icon="readonly ? '' : 'edit'"
            @click-right-icon="emailRefs['emailRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setCoNameERefMap(el, 'coNameERef' + index)"
            label-width="68"
            v-model="formData.contactItems[1].deptName"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="开户银行"
            @click-right-icon="coNameERefs['coNameERef' + index].focus()"
          />
          <van-field
            :ref="(el) => setDeptNameERefMap(el, 'deptNameERef' + index)"
            label-width="34"
            v-model="formData.contactItems[1].bp"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="账号"
            @click-right-icon="deptNameERefs['deptNameERef' + index].focus()"
          />
          <van-field
            :ref="(el) => setPrintmanRefMap(el, 'printmanRef' + index)"
            label-width="68"
            v-model="formData.contactItems[1].printMan"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="用印人"
            @click-right-icon="printmanRefs['printmanRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setPrintphoneRefMap(el, 'printphoneRef' + index)"
            label-width="80"
            v-model="formData.contactItems[1].printPhone"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="用印人电话"
            @click-right-icon="printphoneRefs['printphoneRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setPrintidRefMap(el, 'printidRef' + index)"
            label-width="100"
            v-model="formData.contactItems[1].printId"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="用印人身份证号"
            @click-right-icon="printidRefs['printidRef' + index].focus()"
          />
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { reactive, ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    btnCancelShow: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const formData = ref({ ...props.modelValue })
  const contactInfoActiveIndex = ref(1)
  const coNameRefs = reactive({})
  const bCoNameRefs = reactive({})
  const bAddrRefs = reactive({})
  const addrRefs = reactive({})
  const coNameERefs = reactive({})
  const bDeptNameRefs = reactive({})
  const deptNameERefs = reactive({})
  const contactRefs = reactive({})
  const bContactRefs = reactive({})
  const bPhoneRefs = reactive({})
  const phoneRefs = reactive({})
  const bTitleRefs = reactive({})
  const titleRefs = reactive({})
  const bStateRefs = reactive({})
  const stateRefs = reactive({})
  const bCityRefs = reactive({})
  const cityRefs = reactive({})
  const bZipCodeRefs = reactive({})
  const zipCodeRefs = reactive({})
  const bEmailRefs = reactive({})
  const emailRefs = reactive({})
  const bFaxRefs = reactive({})
  const faxRefs = reactive({})
  const printmanRefs = reactive({})
  const printphoneRefs = reactive({})
  const printidRefs = reactive({})

  const setBCoNameRefMap = (el, item) => {
    if (el && item) {
      bCoNameRefs[item] = el
    }
  }
  const setCoNameRefMap = (el, item) => {
    if (el && item) {
      coNameRefs[item] = el
    }
  }
  const setBAddrRefMap = (el, item) => {
    if (el && item) {
      bAddrRefs[item] = el
    }
  }
  const setAddrRefMap = (el, item) => {
    if (el && item) {
      addrRefs[item] = el
    }
  }
  const setCoNameERefMap = (el, item) => {
    if (el && item) {
      coNameERefs[item] = el
    }
  }
  const setBDeptNameRefMap = (el, item) => {
    if (el && item) {
      bDeptNameRefs[item] = el
    }
  }
  const setDeptNameERefMap = (el, item) => {
    if (el && item) {
      deptNameERefs[item] = el
    }
  }
  const setBContactRefMap = (el, item) => {
    if (el && item) {
      bContactRefs[item] = el
    }
  }
  const setContactRefMap = (el, item) => {
    if (el && item) {
      contactRefs[item] = el
    }
  }
  const setPhoneRefMap = (el, item) => {
    if (el && item) {
      phoneRefs[item] = el
    }
  }
  const setBPhoneRefMap = (el, item) => {
    if (el && item) {
      bPhoneRefs[item] = el
    }
  }
  const setBTitleRefMap = (el, item) => {
    if (el && item) {
      bTitleRefs[item] = el
    }
  }
  const setTitleRefMap = (el, item) => {
    if (el && item) {
      titleRefs[item] = el
    }
  }
  const setBStateRefMap = (el, item) => {
    if (el && item) {
      bStateRefs[item] = el
    }
  }
  const setStateRefMap = (el, item) => {
    if (el && item) {
      stateRefs[item] = el
    }
  }
  const setBCityRefMap = (el, item) => {
    if (el && item) {
      bCityRefs[item] = el
    }
  }
  const setCityRefMap = (el, item) => {
    if (el && item) {
      cityRefs[item] = el
    }
  }
  const setBZipCodeRefMap = (el, item) => {
    if (el && item) {
      bZipCodeRefs[item] = el
    }
  }
  const setZipCodeRefMap = (el, item) => {
    if (el && item) {
      zipCodeRefs[item] = el
    }
  }
  const setBEmailRefMap = (el, item) => {
    if (el && item) {
      bEmailRefs[item] = el
    }
  }
  const setEmailRefMap = (el, item) => {
    if (el && item) {
      emailRefs[item] = el
    }
  }
  const setBFaxRefMap = (el, item) => {
    if (el && item) {
      bFaxRefs[item] = el
    }
  }
  const setFaxRefMap = (el, item) => {
    if (el && item) {
      faxRefs[item] = el
    }
  }
  const setPrintmanRefMap = (el, item) => {
    if (el && item) {
      printmanRefs[item] = el
    }
  }
  const setPrintphoneRefMap = (el, item) => {
    if (el && item) {
      printphoneRefs[item] = el
    }
  }
  const setPrintidRefMap = (el, item) => {
    if (el && item) {
      printidRefs[item] = el
    }
  }

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    {
      deep: true,
      immediate: true,
    }
  )
</script>

<style lang="less" scoped>
  .detail-contact {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(100% - 54.39px - 51.98px - 46px);
    overflow-y: scroll;
  }
  .actives {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 40px;
    height: calc(100% - 54.39px - 51.98px - 46px - 40px);
    overflow: scroll;
  }
  :deep(textarea.van-field__control) {
    border: none !important;
    padding-left: 9px;
    color: rgb(0, 0, 0);
  }
</style>
