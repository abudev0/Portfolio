"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useLanguage } from "@/components/language-provider"
import { LanguageDropdown } from "@/components/language-dropdown"

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const { t, language } = useLanguage()
  const homeLabel = language === "uz" ? "Bosh sahifa" : language === "ru" ? "Главная" : "Home"

  const handleLinkClick = () => {
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="mobile-menu-trigger md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">{t.mobileMenu.openMenu}</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="mobile-menu-sheet w-[86vw] max-w-[340px]">
        <SheetTitle className="mobile-menu-title">
          abdulazizbek<span>.uz</span>
        </SheetTitle>
        <div className="mobile-menu-nav">
          <Link
            href="#home"
            className="mobile-menu-link"
            onClick={handleLinkClick}
          >
            <span>01</span>{homeLabel}
          </Link>
          <Link
            href="#about"
            className="mobile-menu-link"
            onClick={handleLinkClick}
          >
            <span>02</span>{t.nav.about}
          </Link>
          <Link
            href="#projects"
            className="mobile-menu-link"
            onClick={handleLinkClick}
          >
            <span>03</span>{t.nav.projects}
          </Link>
          <Link
            href="#skills"
            className="mobile-menu-link"
            onClick={handleLinkClick}
          >
            <span>04</span>{t.nav.skills}
          </Link>
          <Link
            href="#contact"
            className="mobile-menu-link"
            onClick={handleLinkClick}
          >
            <span>05</span>{t.nav.contact}
          </Link>
          <Button asChild className="mobile-menu-cta">
            <Link href="#contact" onClick={handleLinkClick}>
              {t.nav.contactCta}
            </Link>
          </Button>
          <div className="mobile-menu-language">
            <p>{t.header.languageLabel}</p>
            <LanguageDropdown triggerClassName="w-full" align="start" />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
