import React from 'react'
import { LogIn } from 'lucide-react'

const Header = () => {
  const navItems = [
    'ГЛАВНАЯ',
    'О ШКОЛЕ',
    'КАТАЛОГ КУРСОВ',
    'ПРЕПОДАВАТЕЛИ',
    'КОНТАКТЫ'
  ]

  return (
    <header className="w-full h-[76px] bg-white/10 shadow-custom">
      <div className="w-full h-full flex justify-center items-center px-10 gap-[150px]">
        <div className="font-pacifico text-[32px] leading-[56px] text-accent-red">
          Академия Онлайн
        </div>

        <nav className="flex gap-[27px]">
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="font-manrope text-base leading-[22px] text-black hover:text-accent-blue transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="relative w-[126px] h-[42px]">
          <div className="absolute left-0 top-[11px] w-[20px] h-[20px] border-2 border-black" />
          <button className="absolute left-[40px] top-0 w-[86px] h-[42px] border border-black flex justify-center items-center gap-2 hover:bg-gray-50 transition-colors">
            <LogIn size={16} />
            <span className="font-manrope text-base leading-[22px]">Войти</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header