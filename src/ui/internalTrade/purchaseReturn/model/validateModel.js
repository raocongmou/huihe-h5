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
    reasonsReturn: [{
      required: true,
      message: '请选择退货原因',
      trigger: 'onBlur'
    }],
  }
  goodsRules = {
    returnQuantity: [{
      required: true,
      message: '申请退货数量不能为空或0',
      trigger: 'onBlur'
    }],
    refundPriceReq: [{
      required: true,
      message: '申请退货单价不能为空或0',
      trigger: 'onBlur'
    }],
  }
}

export default new ValidateModel()