import { Dialog, Notify } from 'vant'
import {
  vendorApplyInfo,
  addVendorApply,
  deleteVendor,
  createOa,
  setSAP,
  revokeApproval,
  cancelSapVendorKs,
} from '@/api/newProject/erp.vendor'
import router from '@/router'
import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'
import { nextTick } from 'vue'

class ButtonModel {
  instance = null
  beforeDoSave = (instance) => {
    let userItems = instance.formData.value.userItems
    if (!userItems.length > 0) {
      Notify({ type: 'danger', message: '请新增区域配置' })
      return false
    }
    return true
  }

  saveAfter = (instance) => {
    instance.editStatus.value = 'view'
    instance.setBtnStatus()
    if (instance.changeInput.value) {
      instance.changeInput.value = false
      instance.updateShow.value = false
    }
  }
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
          nextTick(() => {
            instance.detailMainRef.value.formRef.validate().then(async () => {
              let check = this.beforeDoSave(instance)
              if (!check) {
                return
              }
              let pkid = instance.formData.value.pkid
              let docno = instance.formData.value.docno
              instance.formData.value.bankItems.forEach((item, index, arr) => {
                item.defaultflag = parseInt(item.defaultflag)
                item.useflag = parseInt(item.useflag)
              })
              if (pkid > 0 && docno) {
                if (instance.changeInput.value) {
                  instance.formData.value.pkid = null
                  instance.formData.value.auditStatus = 'D'
                  instance.formData.value.applytype = '2'
                  instance.formData.value.docno = ''
                }

                instance.formData.value.bankname = instance.formData.value
                  .bankname
                  ? instance.formData.value.bankname
                  : null
                instance.formData.value.zcdz = instance.formData.value.zcdz
                  ? instance.formData.value.zcdz
                  : null
                instance.formData.value.snapsno = instance.formData.value
                  .snapsno
                  ? instance.formData.value.snapsno
                  : null
                delete instance.formData.value.companyTypes
                delete instance.formData.value.auditname

                addVendorApply(instance.formData.value)
                  .then((res) => {
                    for (let key in res.data) {
                      instance.formData.value[key] = res.data[key]
                    }

                    if (instance.changeInput.value) {
                      instance.docno.value = res.data.docno
                    }
                    Notify({ type: 'success', message: res.msg })
                    this.saveAfter(instance)
                  })
                  .catch((err) => {
                    console.log(err)
                  })
              } else {
                instance.formData.value.type2 = 'N'
                // instance.formData.value.applytype = 1
                instance.formData.value.items = []
                instance.formData.value.versionItems = []
                instance.formData.value.filterFileItems = []
                instance.formData.value.filterBankItems = []
                instance.formData.value.filterItems = []
                addVendorApply(instance.formData.value)
                  .then((res) => {
                    for (let key in res.data) {
                      instance.formData.value[key] = res.data[key]
                    }
                    instance.docno.value = res.data.docno
                    Notify({ type: 'success', message: res.msg })
                    this.saveAfter(instance)
                  })
                  .catch((err) => {
                    console.log(err)
                  })
              }
            })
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
        label: '资料变更',
        color: '#2394f2',
        type: 'primary',
        show: instance.updateShow.value,
        click: () => {
          // instance.editStatus.value = 'edit'
          instance.handleUpdate()
          // instance.changeInput.value = true
          instance.formData.value.auditname = '变更（基本信息)'
          // instance.getVendorInfoDetail()
        },
      },
      {
        label: '删除',
        color: '#e85452',
        type: 'danger',
        show: instance.btnDeleteShow.value,
        click: () => {
          Dialog.confirm({
            title: `确定删除当前客户档案申请吗?`,
            message: `申请单号【${instance.formData.value.docno}】一旦删除，则无法恢复!`,
          }).then(() => {
            deleteVendor(instance.formData.value.docno)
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
          let {
            auditStatus,
            docEntry,
            isNo,
            orderMode,
            fileItems,
            docno,
            pkid,
            type1,
            type6,
          } = instance.formData.value
          let obj = {
            objectNo: 'VD05_A',
            objNo: docno || docEntry,
            auditStatus: auditStatus,
            objId: pkid,
          }
          if (type1 === 'Y' && type6 === 'A') {
            let li_find = 0
            for (let i = 0; i < instance.formData.value.fileItems.length; i++) {
              if (instance.formData.value.fileItems[i].flag4 === 0) {
                li_find = 1
              }
            }
            if (li_find === 0) {
              Notify({
                type: 'danger',
                message: `境内客户请提交营业执照！`,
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
          const auditStatus = instance.formData.value.auditStatus
          if (
            auditStatus === 'Y' ||
            auditStatus === 'Y1' ||
            auditStatus === 'Y2'
          ) {
            Notify({
              type: 'danger',
              message: `当前单据已创建SAP编码，不允许撤销审批！请检查。`,
            })
            return
          }
          instance.cancelApplyRef.value.show({
            objectNo: ObjectNoTypeConstant.VD05_A, // 单据类型
            primaryKey: instance.formData.value.pkid, // 主键值
            contractNumber: instance.formData.value.docno, // 合同号
          })
        },
      },
      {
        label: '提交SAP',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnSapShow.value,
        click: () => {
          let obj = {
            objectNo: ObjectNoTypeConstant.VD05_A,
            objNo: instance.formData.value.vendorno1,
          }
          if (instance.formData.value.sapcode) {
            Notify({ type: 'danger', message: `已提交过SAP！` })
            return
          }
          setSAP(obj)
            .then((res) => {
              Notify({ type: 'success', message: res.msg })
              instance.loadData()
            })
            .catch((res) => {})
        },
      },
    ]
  }
}
export default new ButtonModel()
