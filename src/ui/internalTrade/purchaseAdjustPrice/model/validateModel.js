import { Notify } from 'vant'

class ValidateModel {
  mainRules = {
    purchaser: [{
      required: true,
      message: '请选择采购员',
      trigger: 'onBlur'
    }],
    vendorName: [{
      required: true,
      message: '请选择供应商名称',
      trigger: 'onBlur'
    }],
    warehouseName: [{
      required: true,
      message: '请选择仓库名称',
      trigger: 'onBlur'
    }],
    reasonsAdjustPrice: [{
      required: true,
      message: '请选择调价原因',
      trigger: 'onBlur'
    }],
  }
  goodsRules = {
    adjustPrice: [{
      required: true,
      message: '调后单价不能为空或0',
      trigger: 'onBlur'
    }],
    qtyAdjustment: [{
      required: true,
      message: '申请调整数量不能为空或0',
      trigger: 'onBlur'
    }],
  }
}

export default new ValidateModel()