import { Dialog, Notify } from 'vant'
import { createOa } from '@/api/newProject/erp.vendor'
import { sendSap } from '@/api/newProject/erp.orders'
import { 
  warehouseEntryDelete,
  suspend,
  cancelSuspend,
  termination,
  cancelTermination,
} from '@/api/newProject/erp.purchase'
import { warehouseEntrySave } from '@/api/wareManage/warehouseEntry'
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
            console.log('err', err);
          })
        },
      },
      {
        label: '保存',
        type: 'success',
        show: instance.btnSaveShow.value,
        click: () => {
          // 保存前校验
          let valid = ValidateModel.validate(instance.formData.value)
          if (!valid) return
          warehouseEntrySave(instance.formData.value)
          .then((res) => {
            for(let key in res.data) {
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
            message: `入库单号【${instance.formData.value.wareHsNo}】一旦删除，则无法恢复!`,
          }).then(() => {
            warehouseEntryDelete(instance.formData.value.wareHsId)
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
          let { auditStatus, wareHsId, wareHsNo, orderMode, fileItems } =
            instance.formData.value
          let obj = {
            objectNo: ObjectNoTypeConstant.PM07,
            objNo: wareHsNo,
            auditStatus: auditStatus,
            objId: wareHsId,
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
            objectNo: ObjectNoTypeConstant.PM07, // 单据类型
            primaryKey: instance.formData.value.wareHsId, // 主键值
            contractNumber: instance.formData.value.wareHsNo, // 合同号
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
              objectNo: ObjectNoTypeConstant.PM07,
              objId: instance.formData.value.wareHsId,
              objNo: instance.formData.value.wareHsNo,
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
