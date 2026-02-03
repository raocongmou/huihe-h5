<template>
  <div class="detail-goods">
    <div class="pdt_bt">
      <van-button
        size="small"
        icon="plus"
        color="#2394f2"
        :disabled="readonly"
        @click="handleAddGoods"
      >
        添加商品
      </van-button>
    </div>
    <div class="scroll-wrap">
      <van-collapse v-model="pdtItemsActiveIndex" accordion>
        <van-collapse-item
          v-for="(item, index) in formData.m1Items"
          :key="index"
          :name="index"
          :title="setTitle(item)"
        >
          <van-form label-width="120">
            <van-row>
              <van-col span="12">
                <van-field
                  ref="outQnttyPiece1Ref"
                  v-model="item.outQnttyPiece1"
                  type="number"
                  :readonly="readonly"
                  :right-icon="readonly ? '' : 'edit'"
                  autofocus
                  label="应出数量"
                  label-width="56"
                  @change="
                    (e) =>
                      changeOutQnttyPiece1(e, item, index, 'outQnttyPiece1')
                  "
                  @click-right-icon="outQnttyPiece1Ref.focus()"
                />
              </van-col>
              <van-col span="12">
                <van-field
                  v-model="item.contractNo"
                  readonly
                  label-width="56"
                  label="销售类型"
                />
              </van-col>
              <van-col span="12">
                <van-field
                  v-model="item.uom"
                  readonly
                  label-width="56"
                  label="销售单位"
                />
              </van-col>
            </van-row>
            <!-- <van-field
              v-model="item.specification"
              label="规格"
              placeholder="规格"
              :readonly="readonly"
            /> -->
            <van-row>
              <van-col span="12">
                <van-field
                  v-model="item.transferAmountOut"
                  readonly
                  label="销售金额"
                  label-width="56"
                  required
                />
              </van-col>
              <van-col span="12">
                <van-field
                  v-model="item.amountF"
                  readonly
                  label="销售金额(CNY)"
                  label-width="56"
                />
              </van-col>
              <van-col span="12">
                <van-field
                  v-formatNumber="4"
                  v-model="item.hsdj"
                  type="number"
                  required
                  readonly
                  label="销售单价"
                  label-width="56"
                  :rules="hsdjRules"
                />
                <!-- <van-field
                  v-model="item.hsdj"
                  type="number"
                  required
                  :readonly="readonly || sd01Readonly"
                  :right-icon="readonly || sd01Readonly ? '' : 'edit'"
                  @change="
                    (e) => changeOutQnttyPiece1(e, item, index, 'hsdj')
                  "
                  label="销售单价"
                  label-width="56"
                  :rules="hsdjRules"
                /> -->
              </van-col>
              <van-col span="12">
                <van-field
                  v-formatNumber="4"
                  v-model="item.unitCostF"
                  type="number"
                  required
                  readonly
                  label="销售单价(CNY)"
                  label-width="56"
                  :rules="hsdjRules"
                />
              </van-col>
            </van-row>
            <van-field v-model="item.atr" label="税率" type="number" readonly />
            <!-- <van-field
              v-model="item.atr"
              label="税率"
              type="number"
              :readonly="readonly || sd01Readonly"
              :right-icon="readonly || sd01Readonly ? '' : 'edit'"
            /> -->
            <van-field v-model="item.isNo" readonly label="销售合同/出口发票" />
            <van-field v-model="item.sapUnit" readonly label="SAP计量单位" />
            <van-field
              v-model="item.sapUnitRate"
              readonly
              label="SAP转换比"
              @change="changePdtItemNum(index, 'sapUnitRate')"
            />
            <!-- <van-field
              v-model="item.outFQnttyItem1"
              readonly
              label="实出件数"
              placeholder="实出件数"
            />
            <van-field
              v-model="item.outFQnttyPiece1"
              readonly
              label="实出数量"
              placeholder="实出数量"
            />
            <van-field
              v-model="item.pdtVndNo"
              readonly
              label="商品编码"
              placeholder="商品编码"
            />
            <van-field
              v-model="item.pdtName"
              readonly
              label="中文品名"
              placeholder="中文品名"
            />
            <van-field
              v-model="item.isMid"
              readonly
              label="识别码"
              placeholder="识别码"
            />
            <van-field
              v-model="item.sapPrice"
              readonly
              label="SAP单价(人民币)"
              placeholder="SAP单价(人民币)"
            />
            <van-field
              v-model="item.sapQty"
              readonly
              label="SAP应出数量"
              placeholder="SAP应出数量"
            />
            <van-field
              v-model="item.sapQty1"
              readonly
              label="SAP实出数量"
              placeholder="SAP实出数量"
            /> -->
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
                  @click="handleDeleteGoods(index)"
                />
              </template>
            </van-cell>
          </van-form>
        </van-collapse-item>
      </van-collapse>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, watch } from 'vue'
  import { rMoneyFormat, numberFormat } from '@/utils/format'
  import { Dialog } from 'vant'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: {},
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    sd01Readonly: {
      type: Boolean,
      default: false,
    },
    btnCancelShow: {
      type: Boolean,
      default: false,
    },
    editStatus: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue', 'handleAddGoods'])
  const formData = ref({ ...props.modelValue })
  const pdtItemsActiveIndex = ref(0)
  const outQnttyPiece1Ref = ref(null)

  const handleAddGoods = () => {
    emits('handleAddGoods')
  }
  const setTitle = computed(() => (item) => {
    return (
      item.pdtVndNo +
      (item.pdtName ? '-' + item.pdtName : '') +
      (item.specification ? '-' + item.specification : '')
    )
  })
  // 校验
  const hsdjRules = computed(() => {
    return [{ required: true }]
  })
  //计算金额
  const changeOutQnttyPiece1 = (e, item, index, type) => {
    let {
      hsdj = null,
      outQnttyPiece1 = null,
      transferAmountOut = null,
      sapUnitRate = null,
    } = item
    if (type === 'outQnttyPiece1') {
      // 1.销售金额 = 应出数量 * 销售单价 2.销售单价 = 销售金额 / 应出数量
      if (outQnttyPiece1 && sapUnitRate) {
        formData.value.m1Items[index].sapQty = numberFormat(
          rMoneyFormat(outQnttyPiece1) / rMoneyFormat(sapUnitRate),
          2
        )
      }
      if (hsdj) {
        formData.value.m1Items[index].transferAmountOut = numberFormat(
          rMoneyFormat(outQnttyPiece1) * rMoneyFormat(hsdj),
          2
        )
      } else {
        formData.value.m1Items[index].hsdj = numberFormat(
          rMoneyFormat(transferAmountOut) / rMoneyFormat(outQnttyPiece1),
          4
        )
      }
    } else if (type === 'hsdj') {
      // 1.销售金额 = 应出数量 * 销售单价 2.应出数量 = 销售金额 / 销售单价
      if (outQnttyPiece1) {
        formData.value.m1Items[index].transferAmountOut = numberFormat(
          rMoneyFormat(hsdj) * rMoneyFormat(outQnttyPiece1),
          2
        )
      } else {
        formData.value.m1Items[index].outQnttyPiece1 =
          rMoneyFormat(transferAmountOut) / rMoneyFormat(hsdj)
      }
    }
  }
  // 出库商品删除
  const handleDeleteGoods = (index) => {
    Dialog.confirm({
      title: '提示',
      message: '确认删除当前商品吗?',
    })
      .then(() => {
        if (
          formData.value.m1Items[index].wareHsId ||
          formData.value.m1Items[index].wareHsId == 0
        ) {
          formData.value.filterM1Items.push(formData.value.m1Items[index])
        }
        formData.value.m1Items.splice(index, 1)
      })
      .catch((err) => {
        console.log(err)
      })
  }
  const changePdtItemNum = (index, changeField) => {
    if (changeField === 'sapUnitRate') {
      formData.value.items[index].sapUnitRate = numberFormat(
        formData.value.items[index].sapUnitRate,
        0
      )
    }
  }

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-goods {
    overflow: auto;
    position: relative;
    height: calc(100vh - 162.37px);
    -webkit-overflow-scrolling: touch;
    .pdt_bt {
      width: calc(100% - 32px);
      margin: auto;
      height: 31.98px;
      display: flex;
      button {
        width: 100%;
      }
    }
    .scroll-wrap {
      position: absolute;
      width: 100%;
      height: calc(100vh - 197.35px);
      overflow: auto;
    }
  }
</style>
