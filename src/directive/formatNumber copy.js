import { nextTick } from 'vue'

export default {
  mounted(el, binding) {
    const decimalPlaces = Number(binding.value) || 0

    // 等待 van-field 内部 input 元素渲染完成
    nextTick(() => {
      const input = el.querySelector('input')
      if (!input) return

      const format = () => {
        if (!input.value) return
        const num = parseFloat(input.value)
        if (!isNaN(num)) {
          input.value = num.toFixed(decimalPlaces)
          input.dispatchEvent(new Event('input')) // 同步 v-model
        }
      }

      // 每个 input 独立作用域变量
      let lastValue = input.value

      const onBlur = () => {
        if (input.value !== lastValue) {
          format()
          lastValue = input.value
        }
      }

      // 初始化一次
      format()

      // 绑定事件
      input.addEventListener('blur', onBlur)

      // 记录清理函数
      el._decimalDirective = {
        cleanup: () => {
          input.removeEventListener('blur', onBlur)
        },
      }
    })
  },

  updated(el, binding) {
    // 更新小数位数（支持响应式 v-decimal）
    if (el._decimalDirective) {
      el._decimalDirective.decimalPlaces = Number(binding.value) || 0
    }
  },

  unmounted(el) {
    // 清除事件
    if (el._decimalDirective) {
      el._decimalDirective.cleanup?.()
      delete el._decimalDirective
    }
  },
}
