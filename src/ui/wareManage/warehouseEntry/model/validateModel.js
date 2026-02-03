import { Notify } from 'vant'

class ValidateModel {
  validate = (formData) => {
    // if(!formData.vendorName) {
    //   Notify({ type: 'danger', message: '请先选择供应商!' })
    //   return false
    // }
    // if(!formData.contractType) {
    //   Notify({ type: 'danger', message: '请先填写合同类型!' })
    //   return false
    // }
    // if(!formData.shipTo) {
    //   Notify({ type: 'danger', message: '请先选择交货地点!' })
    //   return false
    // }
    // if(!formData.msd) {
    //   Notify({ type: 'danger', message: '请先选择交货日期!' })
    //   return false
    // }
    // if(!formData.payMode) {
    //   Notify({ type: 'danger', message: '请先选择付款方式!' })
    //   return false
    // }

    return true
  }
}

export default new ValidateModel()