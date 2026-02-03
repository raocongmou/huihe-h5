import { Dialog, Notify } from 'vant'
import { createOa } from '@/api/newProject/erp.vendor'
import {
  purchaseOrderSave,
  purchaseOrderDelete,
  suspend,
  cancelSuspend,
  termination,
  cancelTermination,
} from '@/api/newProject/erp.purchase'
import {
  savePurchaseApply,
  deletePurchaseApply,
  close,
  unClose,
} from '@/api/internalTrade/purchaseApply'
import ValidateModel from './validateModel'
import router from '@/router'
import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

class ButtonModel {
  instance = null
  btns = (instance) => {
    instance = instance.exposed
    return [
      {
        label: '保存',
        type: 'success',
        show: instance.btnSaveShow.value,
        click: () => {
          // 保存前校验
          let valid = ValidateModel.validate(instance.formData.value)
          if (!valid) return

          // 子表校验
          for (let i = 0; i < instance.formData.value.items.length; i++) {
            if (
              instance.formData.value.items[i].quantity == 0 ||
              instance.formData.value.items[i].quantity === '' ||
              instance.formData.value.items[i].quantity === null ||
              instance.formData.value.items[i].quantity === undefined
            ) {
              Notify({
                type: 'danger',
                message: `商品明细第${i + 1}行的申购数量不能为空或0！`,
              })
              return
            }
            if (
              instance.formData.value.items[i].price == 0 ||
              instance.formData.value.items[i].price === '' ||
              instance.formData.value.items[i].price === null ||
              instance.formData.value.items[i].price === undefined
            ) {
              Notify({
                type: 'danger',
                message: `商品明细第${i + 1}行的含税单价(元)不能为空或0！`,
              })
              return
            }
            if (
              instance.formData.value.items[i].amount == 0 ||
              instance.formData.value.items[i].amount === '' ||
              instance.formData.value.items[i].amount === null ||
              instance.formData.value.items[i].amount === undefined
            ) {
              Notify({
                type: 'danger',
                message: `商品明细第${i + 1}行的含税金额(元)不能为空或0！`,
              })
              return
            }
          }

          // 判断从表
          if (instance.formData.value.items.length === 0) {
            Notify({
              type: 'danger',
              message: `请填写商品明细！`,
            })
            return
          }
          // 附件不含有物资申请单，不允许申请审批
          if (
            instance.formData.value.poType != 1 &&
            instance.formData.value.poType != 5 &&
            instance.formData.value.poType != 7
          ) {
            const hasWzsqd = instance.formData.value.fileItems.findIndex(
              (item) => item.flag4 == 1
            )
            if (hasWzsqd == -1) {
              Notify({
                type: 'danger',
                message: `采购申请单的附件必须上传附件类型【物资申请单】，请检查。`,
              })
              return
            }
          }
          savePurchaseApply(instance.formData.value)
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
            title: `确定删除当前采购合同吗?`,
            message: `采购申请单号【${instance.formData.value.poNo}】一旦删除，则无法恢复!`,
          }).then(() => {
            deletePurchaseApply(instance.formData.value.poNo)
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
          let { auditStatus, docEntry, isNo, orderMode, fileItems, poNo } =
            instance.formData.value
          let obj = {
            objectNo: ObjectNoTypeConstant.PM02A,
            objNo: poNo,
            auditStatus: auditStatus,
          }
          // 附件不含有物资申请单，不允许申请审批
          if (
            instance.formData.value.poType != 1 &&
            instance.formData.value.poType != 5 &&
            instance.formData.value.poType != 7
          ) {
            const hasWzsqd = instance.formData.value.fileItems.findIndex(
              (item) => item.flag4 == 1
            )
            if (hasWzsqd == -1) {
              Notify({
                type: 'danger',
                message: `采购申请单的附件必须上传附件类型【物资申请单】，请检查。`,
              })
              return
            }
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
            objectNo: ObjectNoTypeConstant.PM02A, // 单据类型
            contractNumber: instance.formData.value.poNo, // 合同号
          })
        },
      },
      {
        label: '关闭',
        color: '#ff9c00',
        type: 'primary',
        show: instance.btnCloseShow.value,
        click: async () => {
          const { code, msg } = await close(instance.formData.value.poNo)
          if (code === 0) {
            Notify({
              type: 'success',
              message: msg,
            })
            instance.loadDetail()
          }
        },
      },
      {
        label: '取消关闭',
        color: '#ff9c00',
        type: 'primary',
        show: instance.btnCancelCloseShow.value,
        click: async () => {
          const { code, msg } = await unClose(instance.formData.value.poNo)
          if (code === 0) {
            Notify({
              type: 'success',
              message: msg,
            })
            instance.loadDetail()
          }
        },
      },
    ]
  }
}
export default new ButtonModel()
