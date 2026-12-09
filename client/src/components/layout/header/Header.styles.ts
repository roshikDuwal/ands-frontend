export const headerStyles = {
  header: 'relative z-40 flex w-full flex-col bg-white font-raleway shadow-[0_3px_8px_rgba(0,0,0,0.25)]',
  row: 'flex h-20 w-full items-center justify-between px-6 sm:px-[60px]',
  // The logo deliberately overflows the row upwards, overlapping the top bar's empty left side
  logoLink: 'relative block h-20 w-20 shrink-0 sm:w-[115px] xl:w-[200px]',
  logo: 'absolute top-[9px] left-0 h-[50px] w-20 sm:-top-[11px] sm:left-5 sm:h-20 sm:w-[115px] xl:-top-[27px] xl:h-[100px] xl:w-[160px]',
} as const

export const desktopNavStyles = {
  nav: 'hidden w-[70%] items-center justify-end font-roboto lg:flex',
  topLink:
    'flex items-center text-[15px] font-bold uppercase transition-all duration-300 ease-in hover:px-[15px] hover:text-brand-red',
  topItem: 'mx-[3%] whitespace-nowrap',
  topActive: 'text-brand-red',
  topInactive: 'text-black',

  servicesGroup: 'group/services relative mx-[3%] px-1.5',
  dropdown: [
    'invisible absolute top-full right-0 z-50 w-[230px] bg-white py-2 opacity-0 shadow-[4px_5px_10px_-5px_black] transition-opacity',
    'group-focus-within/services:visible group-focus-within/services:opacity-100 group-hover/services:visible group-hover/services:opacity-100',
  ].join(' '),
  dropdownItem: 'group/item relative border-b border-muted py-2.5 pl-2.5 text-center',
  dropdownLink:
    'inline-flex items-center text-[13px] font-semibold tracking-[2px] transition-colors duration-300 hover:text-black',
  dropdownActive: 'text-black',
  dropdownInactive: 'text-muted-dark',
  dropdownDisabled:
    'inline-flex cursor-no-drop items-center text-[13px] font-semibold tracking-[2px] text-muted-dark',
  submenu: [
    'invisible absolute top-0 left-full w-[200px] bg-white tracking-[2px] opacity-0 shadow-[4px_5px_10px_-5px_black] transition-opacity',
    'group-focus-within/item:visible group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:opacity-100',
  ].join(' '),
  submenuItem: 'border-b border-muted py-2.5 pl-2.5 text-left text-xs font-semibold',
  submenuLink: 'text-muted transition-colors duration-100 hover:text-black',
  submenuDisabled: 'cursor-no-drop text-muted',
} as const

export const mobileNavStyles = {
  toggle: 'p-1 text-black lg:hidden',
  toggleIcon: 'size-7',
  backdrop: 'fixed inset-0 z-50 bg-black/50 transition-opacity lg:hidden',
  drawer:
    'fixed top-0 left-0 z-50 flex h-dvh w-[75vw] flex-col overflow-y-auto bg-drawer font-roboto shadow-xl transition-transform duration-300 sm:w-[55vw] lg:hidden',
  drawerHeader: 'mx-auto flex w-[86%] items-center justify-between gap-2 border-b-2 border-black pt-5 pb-4',
  drawerTitle: 'text-[15px] font-extrabold tracking-[1px] text-black sm:text-lg',
  close: 'p-1 text-black',
  closeIcon: 'size-6',
  body: 'mx-auto w-[90%] py-5',
  line: 'my-2',
  link: 'text-sm uppercase transition-colors duration-200 hover:text-black',
  linkActive: 'text-black',
  linkInactive: 'text-muted',
  expandButton: 'flex items-center text-sm uppercase text-muted transition-colors hover:text-black',
  subList: 'mt-1 space-y-2 pl-3',
  subLink: 'text-[15px] text-muted transition-colors hover:text-black',
  subSubList: 'mt-1 space-y-1 pl-4',
  subSubLink: 'text-sm text-muted transition-colors hover:text-black',
  disabled: 'cursor-no-drop text-sm text-muted',
} as const
