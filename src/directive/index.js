import formatNumber from './formatNumber'

export default (app) => {
  app.directive('formatNumber', formatNumber)
}
