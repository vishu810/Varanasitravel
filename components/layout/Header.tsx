'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { href: '/experiences', label: 'Experiences' },
  { href: '/packages', label: 'Packages' },
  { href: '/itinerary', label: 'Build Itinerary' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

const linkClassName = 'text-[#402813] font-medium hover:text-[#D97706] transition'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    function closeOnOutsidePointer(event: PointerEvent) {
      const target = event.target as Node
      if (menuRef.current?.contains(target) || toggleRef.current?.contains(target)) return
      setIsMenuOpen(false)
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isMenuOpen])

  function closeMenuOnLinkClick(event: React.MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest('a')) setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[rgba(201,163,125,0.3)] bg-[rgba(236,209,184,0.92)] backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="font-display text-2xl font-bold text-[#B45309]">
          Varunaassi
        </Link>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={linkClassName}>
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="md:hidden"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          ☰
        </button>
      </div>
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          ref={menuRef}
          aria-label="Mobile"
          className="flex flex-col space-y-4 bg-[rgba(217,119,6,0.06)] p-4 md:hidden"
          onClick={closeMenuOnLinkClick}
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={linkClassName}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
