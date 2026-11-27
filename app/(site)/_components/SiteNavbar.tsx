'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from '@nextui-org/react'
import Logo from '@/components/Logo'
import logout from '@/actions/auth/logout'
import { isStaff } from '@/helpers/roles'

interface SiteNavbarProps {
  session: { email: string; roles: string[] } | null
}

interface MenuItem {
  key: string
  label: string
  href?: string
  danger?: boolean
  readOnly?: boolean
}

type NavLink = { id: string; href: string; label: string }

const BASE_LINKS: NavLink[] = [
  { id: 'inicio', href: '/', label: 'Inicio' },
  { id: 'viajes', href: '/viajes', label: 'Viajes' },
  { id: 'rutas', href: '/#rutas', label: 'Rutas' },
]

export default function SiteNavbar({ session }: SiteNavbarProps) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  // En la página de inicio, "Rutas" es una sección: se marca cuando está a la vista
  const [rutasInView, setRutasInView] = useState(false)
  const staff = session ? isStaff(session.roles) : false

  useEffect(() => {
    if (pathname !== '/') {
      setRutasInView(false)
      return
    }
    const section = document.getElementById('rutas')
    if (!section) return

    const observer = new IntersectionObserver(([entry]) => setRutasInView(entry.isIntersecting), {
      // La sección cuenta como "actual" cuando cruza la franja central de la pantalla
      rootMargin: '-35% 0px -45% 0px',
    })
    observer.observe(section)
    return () => observer.disconnect()
  }, [pathname])

  const links: NavLink[] = [...BASE_LINKS, ...(session ? [{ id: 'boletos', href: '/mis-boletos', label: 'Mis boletos' }] : [])]

  const isActive = (link: NavLink) => {
    switch (link.id) {
      case 'inicio':
        return pathname === '/' && !rutasInView
      case 'rutas':
        return pathname === '/' && rutasInView
      default:
        return pathname === link.href || pathname.startsWith(`${link.href}/`)
    }
  }

  const menuItems: MenuItem[] = session
    ? [
        { key: 'email', label: session.email, readOnly: true },
        { key: 'tickets', label: 'Mis boletos', href: '/mis-boletos' },
        { key: 'account', label: 'Mi cuenta', href: '/mi-cuenta' },
        ...(staff ? [{ key: 'dashboard', label: 'Panel del personal', href: '/dashboard' }] : []),
        { key: 'logout', label: 'Cerrar sesión', danger: true },
      ]
    : []

  return (
    <Navbar
      isMenuOpen={menuOpen}
      onMenuOpenChange={setMenuOpen}
      maxWidth="xl"
      height="4.5rem"
      className="border-b border-sand-300 bg-sand-100/80"
    >
      <NavbarContent justify="start">
        <NavbarMenuToggle aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} className="sm:hidden" />
        <NavbarBrand>
          <Link href="/" aria-label="Ir al inicio">
            <Logo />
          </Link>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden gap-1 sm:flex" justify="center">
        {links.map((link) => {
          const active = isActive(link)
          return (
            <NavbarItem key={link.id} isActive={active}>
              <Link
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active ? 'bg-ink text-white' : 'text-ink-600 hover:bg-sand-200'
                }`}
              >
                {link.label}
              </Link>
            </NavbarItem>
          )
        })}
      </NavbarContent>

      <NavbarContent justify="end">
        {session ? (
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                as="button"
                name={session.email.charAt(0).toUpperCase()}
                classNames={{ base: 'bg-brand-600 text-white font-bold cursor-pointer' }}
                aria-label="Menú de usuario"
              />
            </DropdownTrigger>
            <DropdownMenu
              aria-label="Menú de usuario"
              items={menuItems}
              onAction={(key) => {
                if (key === 'logout') logout()
              }}
            >
              {(item) => (
                <DropdownItem
                  key={item.key}
                  href={item.href}
                  isReadOnly={item.readOnly}
                  color={item.danger ? 'danger' : 'default'}
                  className={item.readOnly ? 'cursor-default opacity-100' : item.danger ? 'text-danger' : ''}
                  textValue={item.label}
                >
                  {item.readOnly ? (
                    <>
                      <p className="text-xs text-ink-500">Sesión iniciada como</p>
                      <p className="font-semibold">{item.label}</p>
                    </>
                  ) : (
                    item.label
                  )}
                </DropdownItem>
              )}
            </DropdownMenu>
          </Dropdown>
        ) : (
          <>
            <NavbarItem className="hidden sm:flex">
              <Button as={Link} href="/login" variant="light" radius="full" className="font-semibold">
                Iniciar sesión
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button as={Link} href="/registro" color="primary" radius="full" className="font-semibold">
                Crear cuenta
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>

      <NavbarMenu className="bg-sand-100 pt-6">
        {links.map((link) => {
          const active = isActive(link)
          return (
            <NavbarMenuItem key={link.id} isActive={active}>
              <Link
                href={link.href}
                className={`block w-full rounded-xl px-3 py-2 text-lg font-semibold ${active ? 'bg-ink text-white' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </NavbarMenuItem>
          )
        })}
        {!session && (
          <NavbarMenuItem>
            <Link href="/login" className="block w-full px-3 py-2 text-lg font-semibold" onClick={() => setMenuOpen(false)}>
              Iniciar sesión
            </Link>
          </NavbarMenuItem>
        )}
      </NavbarMenu>
    </Navbar>
  )
}
