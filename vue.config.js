const path = require('path')
const autoprefixer = require('autoprefixer')
const pxtorem = require('postcss-pxtorem')

module.exports = {
  publicPath: '/',
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.join(__dirname, 'src'),
        '@/assets': path.join(__dirname, 'src/assets'),
        '@/ui': path.join(__dirname, 'src/ui'),
      },
    },
    devtool: process.env.NODE_ENV === 'development' ? '#eval-source-map' : '',
  },
  devServer: {
    clientLogLevel: 'warning',
    historyApiFallback: true,
    hot: true,
    compress: true,
    open: true,
    overlay: {
      warnings: false,
      errors: true,
    },
    publicPath: '/',
    quiet: true,
    proxy: {
      '/order2pdf/': {
        target: 'http://123.60.15.228:8523/pbReport/servlet',
        pathRewrite: { '^/order2pdf/': '/' },
      },

      '/api/ccp-uaa/': {
        target: 'http://123.60.15.228:8523/api',
        pathRewrite: { '^/api/ccp-uaa/': '/ccp-uaa/' },
      },
      '/api/ccp-system/': {
        target: 'http://123.60.15.228:8523/api',
        pathRewrite: { '^/api/ccp-system/': '/ccp-system/' },
      },
      '/api/tscp-enterprise/': {
        logLevel: 'debug',
        // 测试环境网关
        target: 'http://123.60.15.228:8866',
        pathRewrite: { '^/api/tscp-enterprise/': '/tscp-enterprise/' },
      },
      '/api/tscp-operating/': {
        logLevel: 'debug',
        changeOrigin: true,
        target: 'http://123.60.15.228:8866/',
        pathRewrite: { '^/api/tscp-operating/': '/tscp-operating/' },
      },
      '/pbReport/': {
        target: 'http://123.60.15.228:8523/api',
      },
      '/reportApi/': {
        target: 'http://123.60.15.228:8523/api',
        pathRewrite: { '^/reportApi/': '/' },
      },
      '/api/tscp-filesystem/': {
        target: 'http://123.60.15.228:8523/api',
        pathRewrite: { '^/api/tscp-filesystem/': '/tscp-filesystem/' },
      },
      //
      '^/api/': {
        target: `http://124.70.166.12:8523/hh-api`,
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/api/': '',
        },
      },
    },
    allowedHosts: ['test2.frp.wanzw.club'],
    watchOptions: {
      poll: false,
    },
  },
  css: {
    loaderOptions: {
      postcss: {
        plugins: [
          autoprefixer(),
          pxtorem({
            rootValue: 37.5,
            propList: ['*'],
          }),
        ],
      },
    },
  },
}
