import { Plugin } from 'vue'
import icons, {
  getFontAwesomeComponent,
  getIcon,
  getIconHTML,
  IconName
} from './icons'
import naive from './naive'

export default [naive, icons] as Array<Plugin>

export { getFontAwesomeComponent, getIcon, getIconHTML, IconName }
