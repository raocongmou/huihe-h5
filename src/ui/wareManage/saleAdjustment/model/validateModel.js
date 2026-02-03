import { Notify } from 'vant'

class ValidateModel {
  mainRules = {
    employeeName: [{
      required: true,
      message: '请选择业务员',
      trigger: 'onBlur'
    }],
    vendorName: [{
      required: true,
      message: '请选择客户名称',
      trigger: 'onBlur'
    }],
    rpaRemark: [{
      required: true,
      message: '请选择调价原因',
      trigger: 'onBlur'
    }],
    tradeType: [{
      required: true,
      message: '请选择贸易方式',
      trigger: 'onBlur'
    }],
  }
  goodsRules = {
    price: [{
      required: true,
      message: '请输入调后单价',
      trigger: 'onBlur'
    }],
  }
}

export default new ValidateModel()