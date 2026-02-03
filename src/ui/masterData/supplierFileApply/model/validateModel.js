class ValidateModel {
  rules = {
    conamec: [
      {
        // 客户名称
        required: true,
        message: '请输入客户名称',
        trigger: 'onBlur',
      },
    ],
    abbreviation: [
      {
        // 客户简称
        required: true,
        message: '请输入客户简称',
        trigger: 'onBlur',
      },
    ],
    taxno: [
      // 信用代码
      { required: true, message: '请输入信用代码', trigger: 'onBlur' },
      {
        validator: (value) => {
          const validate = (str) => {
            // 不限制是否是数字还是字母 只要长度是18位就行
            return str.length === 18
          }
          if (!validate(value)) {
            return false
          } else {
            return true
          }
        },
        message: '信用代码长度必须是18位',
        trigger: 'onBlur',
      },
    ],
    bankname: [
      { required: true, message: '请输入所属银行', trigger: 'onBlur' },
    ],
    snapsno: [{ required: true, message: '请输入联行号', trigger: 'onBlur' }],
    addr2: [
      {
        // 增值税地址
        required: true,
        message: '请输入增值税地址',
        trigger: 'onBlur',
      },
    ],
    phone2: [
      {
        // 增值税电话
        required: true,
        message: '请输入增值税电话',
        trigger: 'onBlur',
      },
    ],
    bankname2: [
      {
        // 开户银行
        required: true,
        message: '请输入开户银行',
        trigger: 'onBlur',
      },
    ],
    accountno2: [
      {
        // 银行账号
        required: true,
        message: '请输入银行账号',
        trigger: 'onBlur',
      },
    ],
    vndcst: [
      {
        // 客户组
        required: true,
        message: '请输入客户组',
        trigger: 'onBlur',
      },
    ],
    contact: [
      {
        // 联系人
        required: true,
        message: '请输入联系人',
        trigger: 'onBlur',
      },
    ],
    phone: [
      {
        // 电话
        required: true,
        message: '请输入电话',
        trigger: 'onBlur',
      },
    ],
    email: [
      {
        // Email
        required: true,
        message: '请输入Email',
        trigger: 'onBlur',
      },
    ],
    accno: [
      // 法人身份证号
      {
        validator: (value) => {
          const validate = (str) => {
            return /^[1-9]\d{5}(19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[\dXx]$/.test(
              str
            )
          }
          if (!validate(value) && value) {
            return false
          } else {
            return true
          }
        },
        message: '法人身份证号必须是18位合法数字或字母组成',
        trigger: 'onBlur',
      },
    ],
    strLoginLanguage: [
      // 联系人身份证
      {
        validator: (value) => {
          const validate = (str) => {
            return /^[1-9]\d{5}(19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[\dXx]$/.test(
              str
            )
          }
          if (!validate(value) && value) {
            return false
          } else {
            return true
          }
        },
        message: '联系人身份证必须是18位合法数字或字母组成',
        trigger: 'onBlur',
      },
    ],
    authority: [
      // 用印人身份证
      {
        validator: (value) => {
          const validate = (str) => {
            return /^[1-9]\d{5}(19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[\dXx]$/.test(
              str
            )
          }
          if (!validate(value) && value) {
            return false
          } else {
            return true
          }
        },
        message: '用印人身份证必须是18位合法数字或字母组成',
        trigger: 'onBlur',
      },
    ],
  }
}

export default new ValidateModel()
