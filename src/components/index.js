// 按照A-Z排序
import Button from './Button'
import CompanySelect from './CompanySelect'
import CancelApply from './CancelApply'
import DatetimePicker from './DatetimePicker'
import DateYearPicker from './DateYearPicker'
import EmployeeSelect from './EmployeeSelect'
import Files from './Files'
import FieldSelect from './FieldSelect'
import FieldDate from './FieldDate'
import FileViewer from './FileViewer'
import List from './List'
import MuiltipleDialog from './MuiltipleDialog'
import NavBar from './NavBar'
import PlainSearch from './PlainSearch'
import ProductSelect from './ProductSelect'
import RcmSelect from './RcmSelect'
import ReportTemplate from './ReportTemplate' 
import SearchPopup from './SearchPopup'
import StepBar from './StepBar'
import TitleBar from './TitleBar'
import VendorSelect from './VendorSelect'
import WareLocSelect from './WareLocSelect'

const components = [
  Button,
  CompanySelect,
  CancelApply,
  DatetimePicker,
  DateYearPicker,
  EmployeeSelect,
  Files,
  FieldSelect,
  FieldDate,
  FileViewer,
  List,
  MuiltipleDialog,
  NavBar,
  PlainSearch,
  ProductSelect,
  RcmSelect,
  ReportTemplate,
  SearchPopup,
  StepBar,
  TitleBar,
  VendorSelect,
  WareLocSelect,
]

const install = function (Vue, opts = {}) {
  components.map((component) => {
    Vue.component(component.name, component)
  })
}

export default {
  install,
  ...components,
}
