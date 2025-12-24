import React, { useState } from 'react'
import { Search, Monitor, Palette, Code, Music, Brain, Heart, Target, Gamepad2 } from 'lucide-react'

const Courses = () => {
  const categories = [
    { id: 'all', name: 'Все курсы', icon: null },
    { id: 'design', name: 'Дизайн и UX', icon: <Palette size={20} /> },
    { id: 'programming', name: 'Программирование', icon: <Code size={20} /> },
    { id: 'creative', name: 'Творческие профессии', icon: <Music size={20} /> },
    { id: 'ai', name: 'Нейросети', icon: <Brain size={20} /> },
    { id: 'health', name: 'Медицина и здоровье', icon: <Heart size={20} /> },
    { id: 'psychology', name: 'Психология', icon: null },
    { id: 'marketing', name: 'Маркетинг', icon: <Target size={20} /> },
    { id: 'games', name: 'Компьютерные игры', icon: <Gamepad2 size={20} /> },
  ]

  const courses = [
    {
      title: 'Графический дизайнер',
      duration: '15 месяцев',
      category: 'design',
      icon: <Palette size={48} className="text-accent-blue" />
    },
    {
      title: 'Devops-инженер',
      duration: '20 месяцев',
      category: 'programming',
      icon: <Code size={48} className="text-accent-blue" />
    },
    {
      title: '1С-программист',
      duration: '17 месяцев',
      category: 'programming',
      icon: <Monitor size={48} className="text-accent-blue" />
    },
    {
      title: 'Инженер по автоматизации',
      duration: '13 месяцев',
      category: 'programming',
      icon: <Code size={48} className="text-accent-blue" />
    },
    {
      title: 'Интернет-маркетолог',
      duration: '15 месяцев',
      category: 'marketing',
      icon: <Target size={48} className="text-accent-blue" />
    },
    {
      title: 'Режиссер монтажа',
      duration: '7 месяцев',
      category: 'creative',
      icon: <Music size={48} className="text-accent-blue" />
    },
    {
      title: 'Ландшафтный дизайнер',
      duration: '10 месяцев',
      category: 'design',
      icon: <Palette size={48} className="text-accent-blue" />
    },
    {
      title: 'Python-разработчик',
      duration: '12 месяцев',
      category: 'programming',
      icon: <Code size={48} className="text-accent-blue" />
    },
    {
      title: 'Бухгалтер',
      duration: '7 месяцев',
      category: 'other',
      icon: <Target size={48} className="text-accent-blue" />
    },
  ]

  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="w-[1108px] flex flex-col gap-[78px]">
      <div className="flex justify-between items-end">
        <div>
          <div className="font-manrope text-base leading-[22px] text-black">
            Главная / Каталог курсов
          </div>
          <h2 className="font-manrope font-bold text-[40px] leading-[55px] text-black mt-[21px]">
            Все курсы
          </h2>
        </div>

        <div className="flex items-center gap-[14px] w-[315px] h-[54px] bg-gray-200 rounded-[30px] px-5">
          <Search className="text-black" size={24} />
          <input
            type="text"
            placeholder="Поиск по каталогу..."
            className="flex-1 bg-transparent font-manrope text-[18px] leading-[25px] text-black placeholder:text-black outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col gap-[25px]">
        <div className="flex gap-[20px] flex-wrap">
          {categories.slice(0, 5).map(category => (
            <button
              key={category.id}
              className={`flex items-center gap-2 px-[15px] py-[10px] border border-black rounded-[10px] transition-colors ${
                activeCategory === category.id ? 'bg-accent-blue text-white border-accent-blue' : 'hover:bg-gray-100'
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.icon}
              <span className="font-manrope text-[24px] leading-[33px] whitespace-nowrap">
                {category.name}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-[20px] flex-wrap">
          {categories.slice(5).map(category => (
            <button
              key={category.id}
              className={`flex items-center gap-2 px-[15px] py-[10px] border border-black rounded-[10px] transition-colors ${
                activeCategory === category.id ? 'bg-accent-blue text-white border-accent-blue' : 'hover:bg-gray-100'
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.icon}
              <span className="font-manrope text-[24px] leading-[33px] whitespace-nowrap">
                {category.name}
              </span>
            </button>
          ))}
        </div>
        <div className="w-[1018px] h-[2px] bg-black" />
      </div>

      <div className="grid grid-cols-2 gap-[32px]">
        {courses
          .filter(course => 
            (activeCategory === 'all' || course.category === activeCategory) &&
            (searchTerm === '' || course.title.toLowerCase().includes(searchTerm.toLowerCase()))
          )
          .map((course, index) => (
            <div key={index} className="course-card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-manrope text-[32px] leading-[44px] text-black mb-2">
                    {course.title}
                  </h3>
                  <div className="font-manrope text-[13px] leading-[18px] text-black">
                    {course.duration}
                  </div>
                </div>
                <div className="p-2">
                  {course.icon}
                </div>
              </div>
              <button className="w-full py-2 border border-black rounded-[10px] font-manrope text-[13px] leading-[18px] text-black hover:bg-gray-100 transition-colors">
                Попробовать
              </button>
            </div>
          ))}
      </div>
    </div>
  )
}

export default Courses