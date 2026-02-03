import { nextTick } from 'vue'

export default {
  mounted(el, binding) {
    const state = {
      decimalPlaces: Number(binding.value) || 0,
    }

    nextTick(() => {
      const input = el.querySelector('input')
      if (!input) return

      const format = () => {
        if (!input.value) return
        const num = parseFloat(input.value)
        if (!isNaN(num)) {
          input.value = num.toFixed(state.decimalPlaces)
          input.dispatchEvent(new Event('input'))
        }
      }

      let lastValue = input.value

      const onBlur = () => {
        if (input.value !== lastValue) {
          format()
          lastValue = input.value
        }
      }

      format()
      input.addEventListener('blur', onBlur)

      el._decimalDirective = {
        cleanup: () => {
          input.removeEventListener('blur', onBlur)
        },
        state,
      }
    })
  },

  updated(el, binding) {
    const state = el._decimalDirective?.state
    if (state) {
      state.decimalPlaces = Number(binding.value) || 0
    }
  },

  unmounted(el) {
    el._decimalDirective?.cleanup?.()
    delete el._decimalDirective
  },
}
