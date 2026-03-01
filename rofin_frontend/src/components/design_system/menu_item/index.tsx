'use client'
import './styles.css'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretUp, faCaretDown } from '@fortawesome/free-solid-svg-icons'

interface MenuItemProps {
  name: string
  toogleShowSidebar: () => void
  submenus: Array<{
    name: string
    href: string
  }>
}
export default function MenuItem({
  name,
  toogleShowSidebar,
  submenus,
}: MenuItemProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState<boolean>(false)

  const handleClick = (href: string) => {
    toogleShowSidebar()
    router.push(href)
  }

  return (
    <>
      <span
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center cursor-pointer bg-white hover:bg-blue-100 menu px-4 py-2 rounded-l-md transition-colors"
      >
        <span>{name}</span>
        {open ? (
          <FontAwesomeIcon className="text-gray-400" icon={faCaretUp} />
        ) : (
          <FontAwesomeIcon className="text-gray-400" icon={faCaretDown} />
        )}
      </span>
      <ul className={`submenu ${open ? 'open' : ''}`}>
        {submenus?.map((subitem) => (
          <li key={subitem.name} className="ml-4">
            <div
              className="cursor-pointer"
              onClick={() => handleClick(subitem.href)}
            >
              <span
                className={`block px-4 py-2 rounded-md transition-colors 
                            ${
                              pathname === subitem.href
                                ? 'bg-blue-500 text-white'
                                : 'hover:bg-blue-100'
                            }`}
              >
                {subitem.name}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
