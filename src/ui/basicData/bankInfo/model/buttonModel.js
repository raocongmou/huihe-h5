import { Dialog, Notify } from 'vant'
import { saveBankInfo } from '@/api/basicData/bankInfo'
import ValidateModel from './validateModel'

class ButtonModel {
  instance = null
  btns = (instance) => {
    const { proxy } = instance
    return [
      {
        label: '保存',
        type: 'success',
        show: proxy.showSave,
        click: async() => {
          // 主表校验
          for (let item of ValidateModel.mainVallidate) {
            if (proxy.formData[item.fieldValue] === '' || proxy.formData[item.fieldValue] === null || proxy.formData[item.fieldValue] === undefined) {
              Notify({ type: 'danger', message: item.fieldName + '不能为空!' })
              return
            }
          }
          const { code } = await saveBankInfo(proxy.formData)
          if(code === 0) {
            Notify({ type: 'success', message: '保存成功!' })
            proxy.showSave = false
            proxy.showUpdate = true
            proxy.readonly = true
          }
        },
      },
      {
        label: '修改',
        type: 'success',
        show: proxy.showUpdate,
        click: () => {
          proxy.showUpdate = false
          proxy.showSave = true
          proxy.readonly = false
        },
      },
      {
        label: '返回',
        color: '#ff9c00',
        type: 'warning',
        show: true,
        click: () => {
          Dialog.confirm({
            title: '取消对单据的操作',
            message: '当前操作将不会保存您对单据的修改!',
          })
            .then(() => {
              proxy.hide()
            })
            .catch((err) => {
              console.log('err', err)
            })
        },
      },
    ]
  }
}
export default new ButtonModel()
