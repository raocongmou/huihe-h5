import { Notify } from 'vant'

class ValidateModel {
  validate = (formData) => {
    if(!formData.deptType) {
      Notify({ type: 'danger', message: '请先选择部门类型!' })
      return false
    }
    if(!formData.poType) {
      Notify({ type: 'danger', message: '请先填写采购类型!' })
      return false
    }

    return true
  }
}

export default new ValidateModel()