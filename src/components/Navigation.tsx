"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

interface NavItem {
  href: string
  label: string
  newTab?: boolean
}

const LEFT_LINKS: NavItem[] = [
  { href: '/achievements', label: 'Achievements' },
  { href: '/activity', label: 'Activity' },
  { href: '/leaderboards', label: 'Leaderboards' },
]

const RIGHT_LINKS: NavItem[] = [
  { href: '/gallery', label: 'Gallery' },
  { href: 'https://app.ckpvp.com', label: 'Fantasy Arena' },
  { href: 'https://discord.gg/9hgAHRfD9x', label: 'Discord', newTab: true },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const renderDesktopLink = ({ href, label, newTab }: NavItem) => {
    const isActive = pathname === href
    return (
      <Link
        key={href}
        href={href}
        target={newTab ? '_blank' : undefined}
        aria-current={isActive ? 'page' : undefined}
        className={`py-2 border-b-2 text-sm font-medium transition-colors ${
          isActive ? 'border-blood-light text-white' : 'border-transparent text-gray-300 hover:text-white'
        }`}
      >
        {label}
      </Link>
    )
  }

  return (
    <nav className="blood-nav fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex justify-between items-center h-20">
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-red-500 hover:text-red-400 p-3"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>

          {/* Desktop Left Navigation - equal width so logo stays centered */}
          <div className="hidden md:flex md:flex-1 md:items-center md:justify-end md:gap-6 lg:gap-12 md:pr-3">
            {LEFT_LINKS.map(renderDesktopLink)}
          </div>
          
          {/* Centered Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center md:static md:translate-x-0 md:translate-y-0 md:flex-1 md:justify-center">
            <Link href="/" className="blood-logo flex items-center justify-center">
              <Image 
                src="/images/logo_main.png" 
                alt="CBITAHOK KPOBI Logo" 
                width={120} 
                height={120} 
                priority
                quality={100}
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                className="w-20 h-20 md:w-[100px] md:h-[100px] block"
                style={{
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 0 8px rgba(255, 0, 0, 0.5))'
                }}
              />
            </Link>
          </div>
          
          {/* Desktop Right Navigation - equal width so logo stays centered */}
          <div className="hidden md:flex md:flex-1 md:items-center md:justify-end md:gap-6 lg:gap-12 md:pr-3">
            {RIGHT_LINKS.map(renderDesktopLink)}
          </div>

          {/* Mobile placeholder for right side */}
          <div className="md:hidden w-10"></div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-black/95 backdrop-blur-sm border-t border-blood-glow/20">
            <div className="px-4 py-4 space-y-2">
              {[...LEFT_LINKS, ...RIGHT_LINKS].map(({ href, label }) => {
                const isActive = pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block px-3 py-2 border-l-2 text-sm font-medium transition-colors ${
                      isActive ? 'border-blood-light text-white' : 'border-transparent text-gray-300 hover:text-white'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {label}
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
