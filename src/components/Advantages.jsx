import React from 'react'
import { Users, BookOpen, Cpu } from 'lucide-react'

const Advantages = () => {
  const advantages = [
    {
      icon: <Users size={60} className="text-accent-blue" />,
      title: 'Квалифицированные преподаватели',
      description: 'Наши преподаватели — это опытные специалисты, которые умеют доступно объяснять сложные темы и вдохновлять студентов на изучение.',
    },
    {
      icon: <BookOpen size={60} className="text-accent-blue" />,
      title: 'Разнообразие курсов',
      description: 'Мы предлагаем курсы по различным дисциплинам, включая математику, физику, языки, программирование и многое другое. Каждый курс разработан с учетом современных требований и тенденций.',
    },
    {
      icon: <Cpu size={60} className="text-accent-blue" />,
      title: 'Интерактивные материалы',
      description: 'Мы используем современные технологии и интерактивные платформы для обучения, что делает процесс более увлекательным и эффективным.',
    },
  ]

  return (
    <div className="w-[1011px] flex flex-col gap-[100px] py-[40px]">
      <h2 className="font-manrope font-bold text-[48px] leading-[66px] text-black">
        Преимущества Академии Онлайн
      </h2>
      
      <div className="space-y-[85px]">
        {advantages.map((advantage, index) => (
          <div key={index} className={`flex gap-[53px] ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
            <div className="w-[482px]">
              <h3 className="font-manrope font-bold text-[40px] leading-[55px] text-accent-blue mb-[27px]">
                {advantage.title}
              </h3>
              <p className="font-manrope text-[30px] leading-[41px] text-black">
                {advantage.description}
              </p>
            </div>
            <div className="w-[476px] h-[420px] bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl flex items-center justify-center">
              {advantage.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Advantages