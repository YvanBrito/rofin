'use client'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import Button from '../design_system/button'
import { Breadcrumb } from '../design_system/breadcrumb'

interface HeaderProps {
  toogleShowSidebar: () => void
}

export default function Header({ toogleShowSidebar }: HeaderProps) {
  return (
    <header className="flex justify-between items-center gap-4 w-full py-3 px-7">
      <div className="block lg:hidden">
        <Button variant="light" onClick={() => toogleShowSidebar()}>
          <FontAwesomeIcon icon={faBars} />
        </Button>
      </div>
      <div>
        <Breadcrumb />
      </div>
    </header>
  )
}
