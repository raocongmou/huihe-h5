import router from '@/router'
import { Dialog, Notify } from 'vant'
import {
  deleteList,
  submitAPP,
  cancelSap,
} from '@/api/newProject/erp.warehouse'
import { sendSap } from '@/api/newProject/erp.orders'
import { annexText } from '@/api/newProject/erp.isinland'
import {
  getDefaultOrgCoNo,
  getDefaultOrgCoName,
  getCookie,
} from '@/utils/user.setting'
import { dateFormat, rMoneyFormat, numberFormat } from '@/utils/format'
import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

class DetailModel {
  instance = null
  btns = function (instance) {
    instance = instance.exposed
    return [
      {
        label: '取消',
        show: instance.btnCancelShow.value,
        color: '#ff9c00',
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
            .catch(() => {})
        },
      },
      {
        label: '新增',
        icon: 'add',
        show: instance.btnAddShow.value,
        color: '#2394f2',
        click: () => {
          instance.indexValue.value = 0
          instance.titleText.value = '新增出库单'
          instance.active.value = 0
          for (let key in instance.formData.value) {
            instance.formData.value[key] = instance.backupForm.value[key]
          }
          instance.wareDate.value = dateFormat(
            new Date(),
            'yyyy-MM-dd HH:mm:ss'
          )
          instance.formData.value.wareDate = dateFormat(
            new Date(),
            'yyyy-MM-dd'
          )
          instance.formData.value.getDate = dateFormat(
            new Date(),
            'yyyy-MM-dd HH:mm:ss'
          )
          instance.formData.value.enterMan = 0
          instance.formData.value.empNo = getCookie('loginInfo').userNo
          instance.formData.value.empName = getCookie('loginInfo').username
          instance.formData.value.stateText = '未申请审批'
          // 平台公司名称获取
          instance.formData.value.orgCoNo = getDefaultOrgCoNo()
          instance.formData.value.orgNo = getCookie('loginInfo').orgNo
          instance.formData.value.auditStatus = 'D'
          instance.formData.value.currencyCode = 'CNY'
          instance.formData.value.exchangRt = 1.0
          instance.formData.value.wareHsType = 2
          instance.formData.value.wareHsW = '出'
          instance.formData.value.accontrol = '0'
          instance.formData.value.wareHsCode = '20'
          instance.formData.value.objectNo3 = 'PM03'
          instance.formData.value.wareHsClss = '销售商品出库'
          instance.formData.value.accAdtId = 0
          instance.formData.value.soType = 0

          // 联系信息
          instance.formData.value.contactInfoItems.push(
            instance.contactFormW.value, 
            instance.contactFormS.value, 
            instance.contactFormB.value
          )

          //提货方式、仓库费用、运费支付
          instance.formData.value.outType = '收款放货'
          instance.formData.value.feePayer = 'C'
          instance.formData.value.rcvPrt = 'C'

          //产生默认附件记录
          let obj = Object.assign({}, instance.fileItems.value)
          obj.type = ''
          obj.fileDesc = ''
          obj.rowId = 1
          obj.fileName = '收货确认函'
          obj.impDate = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
          obj.empNo = getCookie('loginInfo').userNo
          obj.empName = getCookie('loginInfo').realName
          instance.formData.value.objectDocNo = ObjectNoTypeConstant.PM08
          instance.editStatus.value = 'add'
          instance.setBtnStatus()
        },
      },
      {
        label: '修改',
        show: instance.btnEditShow.value,
        color: '#2394f2',
        click: () => {
          let canEdit = instance.getOrderCanEdit()
          if (canEdit) {
            instance.editStatus.value = 'edit'
            instance.titleText.value = '编辑出库单'
            instance.setBtnStatus()
          }
        },
      },
      {
        label: '删除',
        show: instance.btnDeleteShow.value,
        color: '#e85452',
        click: () => {
          Dialog.confirm({
            title: `确定删除当前出库单吗?`,
            message: `出库单【${instance.formData.value.wareHsNo}】一旦删除，则无法恢复!`,
          })
            .then(() => {
              deleteList(
                instance.formData.value.wareHsId,
                ObjectNoTypeConstant.PM08
              )
                .then((res) => {
                  Notify({ type: 'success', message: '删除成功!' })
                  router.go(-1)
                })
                .catch((err) => {})
            })
            .catch(() => {})
        },
      },
      {
        label: '提交审批',
        show: instance.btnAuditShow.value,
        color: '#2394f2',
        click: () => {
          submitAPP({
            auditStatus: instance.formData.value.auditStatus,
            objId: instance.formData.value.wareHsId,
            objectNo: ObjectNoTypeConstant.PM08,
          })
            .then((res) => {
              Notify({ type: 'success', message: '提交审批成功!' })
              instance.indexValue.value = 0
              instance.active.value = 0
              instance.loadDetail()
            })
            .catch((err) => {})
        },
      },
      {
        label: '撤销审批',
        show: instance.btnCancelAuditShow.value,
        color: '#ff9c00',
        click: () => {
          instance.cancelApplyRef.value.show({
            objectNo: ObjectNoTypeConstant.PM08, // 单据类型
            primaryKey: instance.formData.value.wareHsId, // 主键值
            contractNumber: instance.formData.value.expNoticNo, // 合同号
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
              objectNo: ObjectNoTypeConstant.PM08,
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
      {
        label: '撤销SAP',
        show: instance.btnCancelSapShow.value,
        color: '#ff9c00',
        click: () => {
          if (
            instance.formData.value.oriSapVouNo === '' &&
            instance.formData.value.sapVouNo === ''
          ) {
            Notify({
              type: 'danger',
              message: `当前单据SAP销售订单号和SAP交货单号均不存在,不可撤销SAP！请检查。`,
            })
            return
          }
          cancelSap(instance.formData.value.wareHsId).then(({ code, msg }) => {
            // 刷新列表
            if (code === 0) {
              Notify({
                type: 'success',
                message: msg,
              })
              instance.loadDetail()
            }
          })
        },
      },
      {
        label: '合同预览',
        show: instance.isShowPdfview.value,
        color: '#2394f2',
        click: () => {
          annexText(ObjectNoTypeConstant.PM08)
            .then(({ data }) => {
              let templateFile = data.data[0].templateFile
              let objId = instance.formData.value.wareHsId
              let objNo = instance.formData.value.expNoticNo
              router.push({
                path: '/pdforder',
                query: {
                  objNo,
                  objId,
                  text: templateFile,
                  objectNo: ObjectNoTypeConstant.PM08,
                },
              })
            })
            .catch((err) => {
              console.log('合同预览', err)
            })
        },
      },
    ]
  }
}

export default new DetailModel()
