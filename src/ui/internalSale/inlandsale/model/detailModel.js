import { Dialog, Notify } from 'vant'
import {
  deleteDocentry,
  createOa,
  suspend,
  cancelSuspend,
  termination,
  cancelTermination,
  annexText,
} from '@/api/newProject/erp.isinland'
import router from '@/router'
import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

class DetailModel {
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
              console.log(
                'router.currentRoute.value.query.edit',
                router.currentRoute
              )
              if (router.currentRoute.value.query.edit !== 'ADD') {
                instance.editStatus.value = 'view'
                instance.loadDetail()
              } else {
                router.go(-1)
              }
            })
            .catch(() => {})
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
            title: `确定删除当前销售合同吗?`,
            message: `合同【${instance.formData.value.isNo}】一旦删除，则无法恢复!`,
          }).then(() => {
            deleteDocentry(instance.formData.value.docEntry)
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
          let { auditStatus, docEntry, isNo, orderMode, fileItems } =
            instance.formData.value
          let obj = {
            objectNo: 'PM03',
            objNo: isNo,
            auditStatus: auditStatus,
            objId: docEntry,
          }
          if (orderMode === '非格式合同') {
            if (fileItems.findIndex((file) => file.flag4 == 2) == -1) {
              Notify({
                type: 'danger',
                message: '非格式合同必须上传附件类型为非格式合同模板的附件',
              })
              return
            }
          }
          createOa(obj)
            .then((res) => {
              console.log('res', res)

              if (res.code == 0) {
                Notify({ type: 'success', message: '提交审批成功!' })
                instance.loadDetail()
                instance.indexValue.value = 0
                instance.active.value = 0
              }
            })
            .catch((err) => {
              console.log('err', err)

              // Notify({ type: 'danger', message: err.msg })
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
            objectNo: ObjectNoTypeConstant.PM03, // 单据类型
            primaryKey: instance.formData.value.docEntry, // 主键值
            contractNumber: instance.formData.value.isNo, // 合同号
          })
        },
      },
      {
        label: '作废',
        color: '#ff9c00',
        type: 'primary',
        show: instance.btnContractCancelShow.value,
        click: () => {
          suspend(instance.formData.value.docEntry)
            .then((res) => {
              Notify({ type: 'success', message: '作废成功!' })
              instance.loadDetail()
            })
            .catch((err) => {
              console.log(err)
            })
        },
      },
      {
        label: '取消作废',
        color: '#ff9c00',
        type: 'primary',
        show: instance.btnCancelContractCancelShow.value,
        click: () => {
          cancelSuspend(instance.formData.value.docEntry)
            .then((res) => {
              Notify({ type: 'success', message: '撤销作废成功!' })
              instance.loadDetail()
            })
            .catch((err) => {})
        },
      },
      {
        label: '终止',
        color: '#ff9c00',
        type: 'primary',
        show: instance.terminationShow.value,
        click: async () => {
          const { code, msg, data } = await termination(
            instance.formData.value.docEntry
          )
          if (code === 0) {
            Notify({
              type: 'success',
              message: msg + '，' + data,
            })
            instance.loadDetail()
          }
        },
      },
      {
        label: '取消终止',
        color: '#ff9c00',
        type: 'primary',
        show: instance.cancelTerminationShow.value,
        click: async () => {
          const { code, msg, data } = await cancelTermination(
            instance.formData.value.docEntry
          )
          if (code === 0) {
            Notify({
              type: 'success',
              message: msg + '，' + data,
            })
            instance.loadDetail()
          }
        },
      },
      {
        label: '合同预览',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnPdfView.value,
        click: () => {
          annexText('PM03').then(({ data }) => {
            let templateFile = data.data[0].templateFile
            let objId = instance.formData.value.docEntry
            let objNo = instance.formData.value.isNo
            router.push({
              path: '/pdforder',
              query: {
                objNo,
                objId,
                text: templateFile,
                objectNo: 'PM03',
              },
            })
          })
        },
      },
    ]
  }
}
export default new DetailModel()
