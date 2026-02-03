<template>
  <div class="detail-region-config">
    <div class="add-btn" v-if="!readonly">
      <van-button
        type="default"
        size="small"
        icon="plus"
        color="#2394f2"
        style="width: 95%"
        @click="handleAddPdtItem"
      >
        新 增
      </van-button>
    </div>
    <div :class="setClass">
      <van-collapse
        v-model="activeName"
        accordion
      >
        <van-collapse-item
          v-for="(item, index) in formData.userItems"
          :key="item.pkid"
          :title="item.username"
          >
          <van-form>
            <FieldSelect 
              v-model="item.history"
              fieldName="history"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="60"
              label="启用状态"
              :columns="historyList"
            />
            <van-field
              label-width="105"
              v-model="item.shearid"
              readonly
              name="区域代码"
              label="区域代码"
            />
            <van-field
              label-width="105"
              v-model="item.username"
              readonly
              label="业务员"
            />
            <van-field
              label-width="105"
              v-model="item.unitname1"
              readonly
              label="销售地区"
            />
            <van-field
              label-width="105"
              v-model="item.unitname2"
              readonly
              label="销售组织"
            />

            <van-field
              label-width="105"
              v-model="item.unitname3"
              readonly
              label="大区"
            />
            <van-field
              label-width="105"
              v-model="item.unitname4"
              readonly
              label="省区"
            />
            <van-field
              label-width="105"
              v-model="item.shid"
              readonly
              label="送达方代码"
            />
            <van-field
              label-width="105"
              v-model="item.shaddr"
              readonly
              label="送达方"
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
    <EmployeeSelect
      ref="employeeSelectRef"
      :objectNo="ObjectNoTypeConstant.VD06_A"
      @handleAdd="handleAdd"
    />
  </div>
</template>

<script setup>
  import { ref, computed, watch } from 'vue'
  import { Notify, Dialog } from 'vant'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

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

  const emits = defineEmits(['update:modelValue'])
  const setClass = computed(() => {
    return [!props.readonly ? 'active' : '', 'list']
  })
  const formData = ref(props.modelValue)
  const activeName = ref(0)
  const employeeSelectRef = ref()
  const historyList = [
    { label: '启用', value: 0 },
    { label: '作废', value: 1 },
  ]
  const handleAdd = (item) => {
    let userItem = {
      pkid: null,
      vendorno: null,
      orgclass: 1,
      orgno: item.orgNo,
      shareflag: 1,
      shearid: item.shearid,
      flag: 0,
      flag1: item.flag1,
      history: 0,
      orguid: item.orguid,
      bzirk: item.unitcode_1,
      vkorg: item.unitcode_2,
      vkbur: item.unitcode_3,
      vkgrp: item.unitcode_4,
      userno: item.userNo,
      unitcode: null,
      unitname1: item.unitname_1,
      unitname2: item.unitname_2,
      unitname3: item.unitname_3,
      unitname4: item.orgName,
      unitname5: item.userName,
      unitname: null,
      username: item.userName,
      orgName: item.orgName,
    }
    formData.value.userItems.push(userItem)
    employeeSelectRef.value.hide()
  }
  // 新增一个区域配置明细
  const handleAddPdtItem = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    let type1 = formData.value.type1
    if (type1 !== 'Y') {
      Notify({ type: 'warning', message: '非客户,不可选择区域配置!' })
      return
    }
    employeeSelectRef.value.show()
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
        formData.value.userItems[index].pkid ||
        formData.value.userItems[index].pkid == 0
      ) {
        formData.value.filterUserItems.push(formData.value.userItems[index])
      }
      formData.value.userItems.splice(index, 1)
    })
    .catch((err) => {
      console.log(err)
    })
  }

  watch(() => formData.value, (val) => {
    emits('update:modelValue', val)
  }, { deep: true, immediate: true })

</script>

<style lang="less" scoped>
  .detail-region-config {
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
</style>