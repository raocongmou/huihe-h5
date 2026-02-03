<template>
  <div :class="[btnCancelShow ? 'actives' : '', 'detail-contact']">
    <van-collapse accordion v-model="contactInfoActiveIndex">
      <!-- B是我方联系信息 -->
      <van-collapse-item
        v-for="(item, index) in formData.contactItems"
        :key="index"
        :title="item.controlA.trim() === 'V' ? '客户联系信息' : '我方联系信息'"
      >
        <van-form>
          <van-field
            v-if="item.controlA.trim() === 'B'"
            :ref="(el) => setCoNameRefMap(el, 'coNameRef' + index)"
            label-width="34"
            v-model="item.coName"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="卖方"
            @click-right-icon="coNameRefs['coNameRef' + index].focus()"
          />
          <van-field
            v-else
            :ref="(el) => setCoNameRefMap(el, 'coNameRef' + index)"
            label-width="34"
            v-model="item.coName"
            :readonly="readonly"
            label="买方"
            :right-icon="readonly ? '' : 'edit'"
            @click-right-icon="coNameRefs['coNameRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setAddrRefMap(el, 'addrRef' + index)"
            label-width="34"
            v-model="item.addr"
            :readonly="readonly"
            label="地址"
            :right-icon="readonly ? '' : 'edit'"
            type="textarea"
            autosize
            rows="1"
            @click-right-icon="addrRefs['addrRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setCoNameERefMap(el, 'coNameERef' + index)"
            v-if="item.controlA.trim() === 'B'"
            label-width="68"
            v-model="item.coNameE"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="开户银行"
            @click-right-icon="coNameERefs['coNameERef' + index].focus()"
          />
          <van-field
            :ref="(el) => setDeptNameERefMap(el, 'deptNameERef' + index)"
            v-if="item.controlA.trim() === 'B'"
            label-width="34"
            v-model="item.deptNameE"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="账号"
            @click-right-icon="deptNameERefs['deptNameERef' + index].focus()"
          />
          <van-row justify="space-between">
            <van-col span="12">
              <van-field
                :ref="(el) => setDeptNameRefMap(el, 'deptNameRef' + index)"
                label-width="34"
                v-model="item.deptName"
                :readonly="readonly"
                :right-icon="readonly ? '' : 'edit'"
                label="部门"
                @click-right-icon="deptNameRefs['deptNameRef' + index].focus()"
              />
            </van-col>
            <van-col span="12">
              <van-field
                :ref="(el) => setContactRefMap(el, 'contactRef' + index)"
                label-width="51"
                v-model="item.contact"
                :readonly="readonly"
                :right-icon="readonly ? '' : 'edit'"
                label="联系人"
                @click-right-icon="contactRefs['contactRef' + index].focus()"
              />
            </van-col>
          </van-row>
          <van-field
            :ref="(el) => setPhoneRefMap(el, 'phoneRef' + index)"
            label-width="34"
            v-model="item.phone"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="电话"
            @click-right-icon="phoneRefs['phoneRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setTitleRefMap(el, 'titleRef' + index)"
            label-width="51"
            v-model="item.title"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="职务"
            @click-right-icon="titleRefs['titleRef' + index].focus()"
          />
          <van-row>
            <van-col span="12">
              <van-field
                :ref="(el) => setStateRefMap(el, 'stateRef' + index)"
                label-width="34"
                v-model="item.state"
                :right-icon="readonly ? '' : 'edit'"
                :readonly="readonly"
                label="省"
                @click-right-icon="stateRefs['stateRef' + index].focus()"
              />
            </van-col>
            <van-col span="12">
              <van-field
                :ref="(el) => setCityRefMap(el, 'cityRef' + index)"
                label-width="51"
                v-model="item.city"
                :readonly="readonly"
                :right-icon="readonly ? '' : 'edit'"
                label="市"
                @click-right-icon="cityRefs['cityRef' + index].focus()"
              />
            </van-col>
          </van-row>
          <van-field
            :ref="(el) => setZipCodeRefMap(el, 'zipCodeRef' + index)"
            label-width="68"
            v-model="item.zipCode"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label="邮政编码"
            @click-right-icon="zipCodeRefs['zipCodeRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setEmailRefMap(el, 'emailRef' + index)"
            label-width="68"
            v-model="item.email"
            :readonly="readonly"
            label="E-mail"
            :right-icon="readonly ? '' : 'edit'"
            @click-right-icon="emailRefs['emailRef' + index].focus()"
          />
          <van-field
            :ref="(el) => setFaxRefMap(el, 'faxRef' + index)"
            label-width="68"
            v-model="item.fax"
            :right-icon="readonly ? '' : 'edit'"
            :readonly="readonly"
            label="传真"
            @click-right-icon="faxRefs['faxRef' + index].focus()"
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
  const addrRefs = reactive({})
  const coNameERefs = reactive({})
  const deptNameERefs = reactive({})
  const deptNameRefs = reactive({})
  const contactRefs = reactive({})
  const phoneRefs = reactive({})
  const titleRefs = reactive({})
  const stateRefs = reactive({})
  const cityRefs = reactive({})
  const zipCodeRefs = reactive({})
  const emailRefs = reactive({})
  const faxRefs = reactive({})

  const setCoNameRefMap = (el, item) => {
    if (el && item) {
      coNameRefs[item] = el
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
  const setDeptNameERefMap = (el, item) => {
    if (el && item) {
      deptNameERefs[item] = el
    }
  }
  const setDeptNameRefMap = (el, item) => {
    if (el && item) {
      deptNameRefs[item] = el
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
  const setTitleRefMap = (el, item) => {
    if (el && item) {
      titleRefs[item] = el
    }
  }
  const setStateRefMap = (el, item) => {
    if (el && item) {
      stateRefs[item] = el
    }
  }
  const setCityRefMap = (el, item) => {
    if (el && item) {
      cityRefs[item] = el
    }
  }
  const setZipCodeRefMap = (el, item) => {
    if (el && item) {
      zipCodeRefs[item] = el
    }
  }
  const setEmailRefMap = (el, item) => {
    if (el && item) {
      emailRefs[item] = el
    }
  }
  const setFaxRefMap = (el, item) => {
    if (el && item) {
      faxRefs[item] = el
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
