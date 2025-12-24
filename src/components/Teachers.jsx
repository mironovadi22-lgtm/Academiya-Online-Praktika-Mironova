import React from 'react'

const Teachers = () => {
  const teachers = [
    {
      name: 'Анна Маркова',
      role: 'Руководитель digital-направления в «СберМаркете», экс-топ менеджер «Яндекс.Маркета»',
      color: 'bg-pink-100',
    },
    {
      name: 'Максим Петров',
      role: 'Lead UX/UI Designer в Тинькофф, сооснователь студии дизайна',
      color: 'bg-blue-100',
    },
    {
      name: 'Алиса Ветрова',
      role: 'CEO собственного digital-агентства «ВетроМаркет», блогер-миллионник',
      color: 'bg-purple-100',
    },
  ]

  return (
    <div className="w-[1273px] flex flex-col gap-[51px] py-[50px]">
      <h2 className="font-manrope font-bold text-[55px] leading-[75px] text-black text-center">
        Наши преподаватели
      </h2>
      
      <div className="flex justify-between">
        {teachers.map((teacher, index) => (
          <div 
            key={index} 
            className="w-[387px] h-[606px] bg-gray-50 rounded-[80px] shadow-course p-8 flex flex-col"
          >
            <div className={`w-[226px] h-[339px] ${teacher.color} rounded-[61px] mb-12`} />
            
            <div className="flex-1">
              <h3 className="font-manrope text-[35px] leading-[48px] text-black mb-4">
                {teacher.name}
              </h3>
              <p className="font-manrope text-[15px] leading-[20px] text-black mb-6">
                {teacher.role}
              </p>
              <button className="w-full py-3 border border-black rounded-lg font-manrope text-[23px] leading-[31px] text-black hover:bg-gray-100 transition-colors">
                посмотреть курсы {teacher.name.split(' ')[0]}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Teachers