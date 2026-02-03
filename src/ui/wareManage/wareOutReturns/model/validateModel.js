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
    rpaType: [{
      required: true,
      message: '请选择调/退类型',
      trigger: 'onBlur'
    }],
    rpaRemark: [{
      required: true,
      message: '请选择调/退原因',
      trigger: 'onBlur'
    }],
    tradeType: [{
      required: true,
      message: '请选择贸易方式',
      trigger: 'onBlur'
    }],
    wareLocName: [{
      required: true,
      message: '请选择仓库名称',
      trigger: 'onBlur'
    }],
  }
  goodsRules = {
    price: [{
      required: true,
      message: '请输入退/调单价',
      trigger: 'onBlur'
    }],
    quantity: [{
      required: true,
      message: '请输入申请调/退数量',
      trigger: 'onBlur'
    }],
    amount: [{
      required: true,
      message: '请输入申请调/退金额',
      trigger: 'onBlur'
    }],
  }
}

export default new ValidateModel()