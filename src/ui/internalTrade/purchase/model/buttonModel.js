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
import ValidateModel from './validateModel'
import router from '@/router'
import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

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
          console.log('保存')

          // 保存前校验
          let valid = ValidateModel.validate(instance.formData.value)
          if (!valid) return
          for (let i = 0; i < instance.formData.value.items.length; i++) {
            if (
              instance.formData.value.items[i].unitStdCost == 0 ||
              instance.formData.value.items[i].unitStdCost == null ||
              instance.formData.value.items[i].unitStdCost == undefined ||
              instance.formData.value.items[i].unitStdCost == ''
            ) {
              Notify({
                type: 'danger',
                message: `商品明细的第${i + 1}行的采购单价不能为空或0！`,
              })
              return
            }
            if (
              instance.formData.value.items[i].quantity == 0 ||
              instance.formData.value.items[i].quantity == null ||
              instance.formData.value.items[i].quantity == undefined ||
              instance.formData.value.items[i].quantity == ''
            ) {
              Notify({
                type: 'danger',
                message: `商品明细的第${i + 1}行的采购数量不能为空或0！`,
              })
              return
            }
          }
          purchaseOrderSave(instance.formData.value)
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
            title: `确定删除当前采购合同吗?`,
            message: `采购合同号【${instance.formData.value.poNo}】一旦删除，则无法恢复!`,
          }).then(() => {
            purchaseOrderDelete(instance.formData.value.docEntry)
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
            objectNo: ObjectNoTypeConstant.PM02,
            objNo: poNo,
            auditStatus: auditStatus,
            objId: docEntry,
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
            objectNo: ObjectNoTypeConstant.PM02, // 单据类型
            primaryKey: instance.formData.value.docEntry, // 主键值
            contractNumber: instance.formData.value.poNo, // 合同号
          })
        },
      },
      {
        label: '作废',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnContractCancelShow.value,
        click: () => {
          suspend(instance.formData.value.docEntry)
            .then((res) => {
              Notify({ type: 'success', message: res.msg })
              instance.loadData()
            })
            .catch((err) => {
              Notify({ type: 'danger', message: err.msg })
            })
        },
      },
      {
        label: '取消作废',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnCancelContractCancelShow.value,
        click: () => {
          cancelSuspend(instance.formData.value.docEntry)
            .then((res) => {
              Notify({ type: 'success', message: res.msg })
              instance.loadData()
            })
            .catch((err) => {
              Notify({ type: 'danger', message: err.msg })
            })
        },
      },
      {
        label: '终止',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnTerminationShow.value,
        click: () => {
          termination(instance.formData.value.docEntry)
            .then((res) => {
              Notify({ type: 'success', message: res.msg })
              instance.loadData()
            })
            .catch((err) => {
              Notify({ type: 'danger', message: err.msg })
            })
        },
      },
      {
        label: '取消终止',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnCancelTerminationShow.value,
        click: () => {
          termination(instance.formData.value.docEntry)
            .then((res) => {
              Notify({ type: 'success', message: res.msg })
              instance.loadData()
            })
            .catch((err) => {
              Notify({ type: 'danger', message: err.msg })
            })
        },
      },
    ]
  }
}
export default new ButtonModel()
