'use client'
import './styles.css'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import MenuItem from '../design_system/menu_item'
import Button from '../design_system/button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { signOut } from 'next-auth/react'
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { Session } from 'next-auth'

interface PropsSidebar {
  session: Session | null
  showSidebar: boolean
  toogleShowSidebar: () => void
}

export default function Sidebar({
  session,
  showSidebar,
  toogleShowSidebar,
}: PropsSidebar) {
  const pathname = usePathname()
  const router = useRouter()

  const navItems = [
    { name: 'Dashboard', href: '/dashboard' },
    {
      name: 'Transações',
      submenus: [
        {
          name: 'Detalhes',
          href: '/transacao/detalhes',
        },
        {
          name: 'Nova transação',
          href: '/transacao/novo',
        },
      ],
    },
  ]

  const handleClick = (href: string) => {
    toogleShowSidebar()
    router.push(href)
  }

  return (
    <>
      <div
        onClick={toogleShowSidebar}
        className={`${
          showSidebar ? ' z-[9998]' : 'hidden'
        } fixed top-0 bottom-0 left-0 right-0 bg-[#0006] lg:hidden`}
      ></div>
      <aside
        className={`sidebar z-[9999] ${
          showSidebar ? 'open' : ''
        } bg-white mr-4 fixed lg:static`}
      >
        <div className="mt-10 mb-14 flex flex-col justify-center items-center">
          <Image src="/rofin_head.png" alt="rofin" width={100} height={100} />
          {session?.user.email}
        </div>
        <nav className="ml-2 flex flex-col gap-4">
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                {item.href ? (
                  <div
                    className="cursor-pointer"
                    onClick={() => handleClick(item.href)}
                  >
                    <span
                      className={`block px-4 py-2 rounded-l-md transition-colors  
                    ${
                      pathname === item.href
                        ? 'bg-blue-500 text-white'
                        : 'hover:bg-blue-100'
                    }`}
                    >
                      {item.name}
                    </span>
                  </div>
                ) : (
                  <MenuItem
                    name={item.name}
                    submenus={item.submenus || []}
                    toogleShowSidebar={toogleShowSidebar}
                  />
                )}
              </li>
            ))}
            <li className="pl-1.5">
              <Button onClick={() => signOut()} variant="link">
                <FontAwesomeIcon icon={faArrowRightFromBracket} /> Sair
              </Button>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  )
}
