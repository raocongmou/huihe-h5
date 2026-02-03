import { Dialog, Notify } from 'vant'
import { cancelSapVendorKs } from '@/api/newProject/erp.vendor'
import router from '@/router'

class ButtonModel {
  instance = null
  btns = (instance) => {
    instance = instance.exposed
    return [
      {
        label: '资料变更',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnUpdateShow.value,
        click: () => {
          router.push({
            path: '/masterData/supplierFileApply/detail',
            query: {
              primaryKey: instance.formData.value.vendorNo,
              applytype: '2',
            },
          })
        },
      },
      { 
        label: '作废',
        color: '#2394f2',
        type: 'primary',
        show: instance.btnIsCancelShow.value,
        click: () => {
          cancelSapVendorKs(instance.formData.value.vendorno1)
          .then((res) => {
            Notify({ type: 'success', message: res.msg })
            instance.loadDetail()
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
