import { Dialog, Notify } from 'vant'
import { createOa } from '@/api/newProject/erp.vendor'
import { sendSap } from '@/api/newProject/erp.orders'
import {
  suspend,
  cancelSuspend,
  termination,
  cancelTermination,
} from '@/api/newProject/erp.purchase'
import {
  imAdjustPriceSave,
  imAdjustPriceDelete,
} from '@/api/internalTrade/purchaseAdjustPrice'
import ValidateModel from './validateModel'
import router from '@/router'
import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'
import { nextTick } from 'vue'

class ButtonModel {
  instance = null
  btns = (instance) => {
    instance = instance.exposed
    return [
      {
        label: '取消',
        color: '#ff9c00',
        type: 'warning',
        show: instance.btnCancelShow.value,
        click: () => {
          Dialog.confirm({
            title: '取消对单据的操作',
            message: '当前操作将不会保存您对单据的修改!',
          })
            .then(() => {
              if (router.currentRoute.value.query.edit !== 'add') {
                instance.editStatus.value = 'view'
                instance.loadDetail()
              } else {
                router.go(-1)
              }
            })
            .catch((err) => {
              console.log('err', err)
            })
        },
      },
      {
        label: '保存',
        type: 'success',
        show: instance.btnSaveShow.value,
        click: () => {
          // 保存前主表校验
          for (let key in ValidateModel.mainRules) {
            if (
              instance.formData.value[key] === null ||
              instance.formData.value[key] === '' ||
              instance.formData.value[key] === undefined
            ) {
              Notify({
                type: 'danger',
                message: ValidateModel.mainRules[key][0].message,
              })
              return
            }
          }
          // 在判断从表
          if (instance.formData.value.items.length === 0) {
            Notify({
              type: 'danger',
              message: `请填写商品明细！`,
            })
            return
          }
          // 保存前子表校验
          for (let key in ValidateModel.goodsRules) {
            for (let i = 0; i < instance.formData.value.items.length; i++) {
              // if (
              //   instance.formData.value.items[i][key] === null ||
              //   instance.formData.value.items[i][key] === '' ||
              //   instance.formData.value.items[i][key] === undefined ||
              //   instance.formData.value.items[i][key] == 0
              // ) {
              //   Notify({
              //     type: 'danger',
              //     message:
              //       '第' +
              //       (i + 1) +
              //       '行' +
              //       ValidateModel.goodsRules[key][0].message,
              //   })
              //   return
              // }
              if (
                instance.formData.value.items[i].adjustPrice ==
                instance.formData.value.items[i].oriPurchaseUnitPrice
              ) {
                Notify({
                  type: 'danger',
                  message: `第${i + 1}行的单价没有变化，不可保存！`,
                })
                return
              }
              if (
                instance.formData.value.items[i].adjustPrice == 0 ||
                instance.formData.value.items[i].adjustPrice === null ||
                instance.formData.value.items[i].adjustPrice === '' ||
                instance.formData.value.items[i].adjustPrice === undefined
              ) {
                Notify({
                  type: 'danger',
                  message: `商品明细的第${i + 1}行的调后单价不能为空或0！`,
                })
                return
              }
              if (
                instance.formData.value.items[i].qtyAdjustment === '' ||
                instance.formData.value.items[i].qtyAdjustment === null ||
                instance.formData.value.items[i].qtyAdjustment === undefined
              ) {
                Notify({
                  type: 'danger',
                  message: `请填写第${i + 1}行的申请调整数量！`,
                })
                return
              }
            }
          }
          imAdjustPriceSave(instance.formData.value)
            .then((res) => {
              for (let key in res.data) {
                instance.formData.value[key] = res.data[key]
              }
              Notify({ type: 'success', message: res.msg })
              instance.editStatus.value = 'view'
              instance.setBtnStatus()
            })
            .catch((err) => {
              console.log(err)
            })
        },
      },
      {
        label: '新增',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnAddShow.value,
        click: () => {
          instance.addOrder()
        },
      },
      {
        label: '修改',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnEditShow.value,
        click: () => {
          instance.handleUpdate()
        },
      },
      {
        label: '删除',
        color: '#e85452',
        type: 'danger',
        show: instance.btnDeleteShow.value,
        click: () => {
          Dialog.confirm({
            title: `确定删除当前销售退调单吗?`,
            message: `入库单号【${instance.formData.value.rpaNo}】一旦删除，则无法恢复!`,
          }).then(() => {
            imAdjustPriceDelete(instance.formData.value.rpaNo)
              .then((res) => {
                if (res.code === 0) {
                  Notify({ type: 'success', message: '删除成功!' })
                  router.go(-1)
                } else {
                  Notify({
                    type: 'danger',
                    message: '删除单据失败!' + res.msg,
                  })
                }
              })
              .catch((err) => {
                Notify({ type: 'danger', message: '删除单据失败!' + res.msg })
              })
          })
        },
      },
      {
        label: '提交审批',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnAuditShow.value,
        click: () => {
          let { auditStatus, rpaNo, orderMode, fileItems } =
            instance.formData.value
          let obj = {
            objectNo: ObjectNoTypeConstant.PM07A,
            objNo: rpaNo,
            auditStatus: auditStatus,
            objId: null,
          }
          if (
            instance.formData.value.fileItems.findIndex(
              (file) => file.flag4 === 1
            ) === -1
          ) {
            Notify({
              type: 'danger',
              message: `销售调价单的附件必须上传附件类型【调价协议】，请检查。`,
            })
            return
          }
          createOa(obj)
            .then((res) => {
              if (res.code == 0) {
                Notify({ type: 'success', message: res.msg })
                instance.loadDetail()
              }
            })
            .catch((err) => {
              Notify({ type: 'danger', message: err.msg })
            })
        },
      },
      {
        label: '撤销审批',
        color: '#ff9c00',
        type: 'primary',
        show: instance.btnCancelAuditShow.value,
        click: () => {
          instance.cancelApplyRef.value.show({
            objectNo: ObjectNoTypeConstant.PM07A, // 单据类型
            primaryKey: null, // 主键值
            contractNumber: instance.formData.value.rpaNo, // 合同号
          })
        },
      },
      {
        label: '提交SAP',
        show: instance.btnSapShow.value,
        color: '#2394f2',
        click: () => {
          const params = Object.assign(
            {},
            {
              auditStatus: instance.formData.value.auditStatus,
              objectNo: ObjectNoTypeConstant.PM07A,
              objId: 0,
              objNo: instance.formData.value.rpaNo,
            }
          )
          sendSap(params)
            .then(({ code, msg }) => {
              if (code === 0) {
                Notify({
                  type: 'success',
                  message: msg,
                })
                instance.loadDetail()
              }
            })
            .catch((err) => {
              console.log(err)
            })
        },
      },
    ]
  }
}
export default new ButtonModel()
