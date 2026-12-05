import { Icon, IconDefinition, icon } from "@fortawesome/fontawesome-svg-core";
import {
  faArrowRightFromBracket,
  faBell,
  faChartLine,
  faCheck,
  faChevronRight,
  faClockRotateLeft,
  faComments,
  faDesktop,
  faEllipsis,
  faFolder,
  faGear,
  faHouse,
  faMagnifyingGlass,
  faMoon,
  faPaperPlane,
  faPlus,
  faSliders,
  faSun,
  faUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { App, h } from "vue";
import { enumKeys } from "@/types";

export enum IconName {
  Moon = "faMoon",
  Sun = "faSun",
  House = "faHouse",
  Folder = "faFolder",
  ChartLine = "faChartLine",
  Gear = "faGear",
  User = "faUser",
  Bell = "faBell",
  Plus = "faPlus",
  Search = "faMagnifyingGlass",
  Sliders = "faSliders",
  Clock = "faClockRotateLeft",
  Check = "faCheck",
  Desktop = "faDesktop",
  ChevronRight = "faChevronRight",
  Comments = "faComments",
  PaperPlane = "faPaperPlane",
  Ellipsis = "faEllipsis",
  Close = "faXmark",
  SignOut = "faArrowRightFromBracket",
}

const icons: Record<IconName, IconDefinition> = {
  [IconName.Moon]: faMoon,
  [IconName.Sun]: faSun,
  [IconName.House]: faHouse,
  [IconName.Folder]: faFolder,
  [IconName.ChartLine]: faChartLine,
  [IconName.Gear]: faGear,
  [IconName.User]: faUser,
  [IconName.Bell]: faBell,
  [IconName.Plus]: faPlus,
  [IconName.Search]: faMagnifyingGlass,
  [IconName.Sliders]: faSliders,
  [IconName.Clock]: faClockRotateLeft,
  [IconName.Check]: faCheck,
  [IconName.Desktop]: faDesktop,
  [IconName.ChevronRight]: faChevronRight,
  [IconName.Comments]: faComments,
  [IconName.PaperPlane]: faPaperPlane,
  [IconName.Ellipsis]: faEllipsis,
  [IconName.Close]: faXmark,
  [IconName.SignOut]: faArrowRightFromBracket,
};

export function getIcon(name: IconName): Icon {
  return icon(icons[name]);
}

export function getIconHTML(name: IconName): string | undefined {
  return getIcon(name).html?.[0];
}

export function getFontAwesomeComponent(name: IconName) {
  return () => h(FontAwesomeIcon, { icon: icons[name], "aria-hidden": "true" });
}

export default {
  install(app: App) {
    app.component("FontAwesomeIcon", FontAwesomeIcon);
    for (const name of enumKeys(IconName)) {
      app.component(name, getFontAwesomeComponent(IconName[name]));
    }
  },
};
