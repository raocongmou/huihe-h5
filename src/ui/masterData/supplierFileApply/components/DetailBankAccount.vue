<template>
  <div class="detail-bank-account">
    <div class="add-btn" v-if="!readonly">
      <van-button
        type="default"
        size="small"
        icon="plus"
        color="#2394f2"
        style="width: 95%"
        @click="handleAdd"
      >
        新 增
      </van-button>
    </div>
    <div :class="setClass">
      <van-collapse v-model="bankIndex" accordion>
        <van-collapse-item
          v-for="(items, index) in formData.bankItems"
          :title="index + 1 + '.  ' + items.bankname"
          :key="items.pkid"
          >
          <van-form>
            <van-field
              :ref="(el) => setBanknameRefMap(el, 'banknameRef' + index)"
              label-width="105"
              v-model="items.bankname"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="banknameRefs['banknameRef' + index].focus()"
              label="银行名称"
            />
            <van-field
              :ref="(el) => setAccountnoRefMap(el, 'accountnoRef' + index)"
              label-width="105"
              v-model="items.accountno"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="accountnoRefs['accountnoRef' + index].focus()"
              label="账号"
            />
            <van-field
              :ref="(el) => setSnapsnoRefMap(el, 'snapsnoRef' + index)"
              label-width="105"
              v-model="items.snapsno"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="snapsnoRefs['snapsnoRef' + index].focus()"
              label="联行号(CNAPS)"
            />
            <FieldSelect 
              v-model="items.banktypeno"
              fieldName="banktypeno"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="60"
              label="银行类别"
              :columns="Storage.get('enumList').banktype"
            />
            <FieldSelect 
              v-model="items.useflag"
              fieldName="useflag"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="60"
              label="使用"
              :columns="useflagList"
            />
            <FieldSelect 
              v-model="items.defaultflag"
              fieldName="defaultflag"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="60"
              label="默认"
              :columns="useflagList"
            />
            <van-field
              :ref="(el) => setMemoRefMap(el, 'memoRef' + index)"
              label-width="105"
              v-model="items.memo"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="memoRefs['memoRef' + index].focus()"
              label="备注"
            />
            <van-cell title="操作行" v-if="!readonly">
              <template #right-icon>
                <van-button
                  color="#e85452"
                  square
                  size="small"
                  type="danger"
                  icon="delete"
                  text="删除"
                  style="height: 26px; width: 64px"
                  @click="handleDelete(index)"
                />
              </template>
            </van-cell>
          </van-form>
        </van-collapse-item>
      </van-collapse>
    </div>
    <van-action-sheet
      v-model:show="actionShow"
      :actions="actionItems"
      @select="selectItemAction"
      :description="actionDesc"
      cancel-text="取消"
    />
  </div>
</template>

<script setup>
  import { ref, reactive, computed, watch, onMounted } from 'vue'
  import { Notify, Dialog } from 'vant'
  import Storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const setClass = computed(() => {
    return [!props.readonly ? 'active' : '', 'list']
  })
  const formData = ref(props.modelValue)
  const bankIndex = ref(0)
  const activeFormFiledIndex = ref(null)
  const activeFormFiled = ref('')
  const actionDesc = ref('')
  const actionItems = ref([])
  const banktypenoArr = reactive([])
  const actionShow = ref(false)
  const useflagList = [
    { value: 0, label: '否' },
    { value: 1, label: '是' },
  ]

  const handleAdd = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    formData.value.bankItems.push({
      accountno: '',
      bankname: '',
      banktypeno: '',
      defaultflag: 0,
      docno: '',
      memo: '',
      snapsno: '',
      useflag: 1,
    })
  }
  let banknameRefs = reactive({})
  let accountnoRefs = reactive({})
  let snapsnoRefs = reactive({})
  let banktypenoRefs = reactive({})
  let memoRefs = reactive({})
  const setBanknameRefMap = (el, item) => {
    if (el && item) {
      banknameRefs[item] = el
    }
  }
  const setAccountnoRefMap = (el, item) => {
    if (el && item) {
      accountnoRefs[item] = el
    }
  }
  const setSnapsnoRefMap = (el, item) => {
    if (el && item) {
      snapsnoRefs[item] = el
    }
  }
  const setBanktypenoRefMap = (el, item) => {
    if (el && item) {
      banktypenoRefs[item] = el
    }
  }
  const setMemoRefMap = (el, item) => {
    if (el && item) {
      memoRefs[item] = el
    }
  }
  const handleSelect = (field, index) => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    activeFormFiled.value = field
    activeFormFiledIndex.value = index
    resetActionUserItems(field)
    actionShow.value = true
  }
  const resetActionUserItems = (filedName) => {
    actionItems.value = []
    if (filedName === null || filedName === '') {
      return
    }
    if(filedName === 'banktypeno') {
      actionDesc.value = '请选择银行类别'
      let { banktype } = Storage.get('enumList').banktype
      for (let index = 0; index < banktype.length; index++) {
        let item = { name: '', code: '' }
        item.name = banktype[index].label
        item.code = banktype[index].value
        actionItems.value.push(item)
      }
    }
  }
  const selectItemAction = (item) => {
    if (activeFormFiled.value === 'banktypeno') {
      formData.value.bankItems[activeFormFiledIndex.value].banktypeno = item.code
      banktypenoArr[activeFormFiledIndex.value] = item.name
    } 
    actionShow.value = false
    activeFormFiled.value = ''
  }
  const handleDelete = (index) => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可删除!' })
      return
    }
    Dialog.confirm({
      title: '提示',
      message: '确认删除当前银行账号吗',
    })
    .then(() => {
      if (
        formData.value.bankItems[index].pkid ||
        formData.value.bankItems[index].pkid == 0
      ) {
        formData.value.filterBankItems.push(formData.value.bankItems[index])
      }
      formData.value.bankItems.splice(index, 1)
    })
    .catch((err) => {
      console.log(err)
    })
  }

  watch(() => formData.value.bankItems, (val) => {
    if(formData.value.bankItems.length > 0){
      formData.value.bankItems.forEach((item) => {
        Storage.get('enumList').banktype.forEach(iten => {
          if(iten.value === item.banktypeno) {
            banktypenoArr.push(iten.label)
          }
        })
      })
    }
  }, { immediate: true, deep: true })

  watch(() => formData.value, (val) => {
    emits('update:modelValue', val)
  }, { deep: true, immediate: true })
</script>

<style lang="less" scoped>
  .detail-bank-account {
    height: auto;
    .add-btn {
      height: 31.98px;
      display: flex;
      justify-content: center;
    }
    .list {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: calc(100% - 54.39px - 51.98px - 46px);
      overflow-y: scroll;
      &.active {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: calc(100% - 54.39px - 51.98px - 46px - 31.98px);
        overflow-y: scroll;
      }
    }
  }
  ::v-deep(.van-field__control--custom) {
    justify-content: end;
    .van-radio--horizontal:nth-child(2) {
      margin-right: 0;
    }
  }
</style>