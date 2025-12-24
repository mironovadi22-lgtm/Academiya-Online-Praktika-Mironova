import React from 'react'

const Contact = () => {
  return (
    <div className="w-full bg-gray-50 shadow-inner py-[25px]">
      <div className="w-[1238px] mx-auto flex justify-between items-start gap-[119px]">
        <div className="w-[551px] space-y-[63px]">
          <div>
            <h3 className="font-manrope font-bold text-[20px] leading-[27px] text-black mb-[30px]">
              Остались вопросы? Мы всегда на связи!
            </h3>
            <p className="font-manrope text-[16px] leading-[22px] text-black">
              Свяжитесь с нами удобным способом, и команда поддержки поможет с выбором курса, оформлением или техническими вопросами.
            </p>
          </div>
          
          <div className="space-y-[45px]">
            <div>
              <div className="font-manrope text-[20px] leading-[27px] text-black mb-[18px]">
                Телефон: 8 (800) 123-45-67
              </div>
              <div className="font-manrope text-[20px] leading-[27px] text-black mb-[18px]">
                Email: support@akademiya-online.ru
              </div>
              <div className="font-manrope text-[20px] leading-[27px] text-black">
                Telegram: @akademiya_online_support
              </div>
            </div>
            
            <div>
              <div className="font-pacifico text-[32px] leading-[56px] text-accent-red mb-[56px]">
                Академия Онлайн
              </div>
              <div className="font-manrope text-[20px] leading-[27px] text-black text-right">
                Образование, которое работает.
              </div>
            </div>
          </div>
        </div>

        <div className="w-[568px]">
          <div className="flex justify-between">
            <div>
              <h4 className="font-manrope font-bold text-[25px] leading-[34px] text-black mb-[70px]">
                Академия
              </h4>
              <div className="space-y-[56px]">
                {['Главная', 'О школе', 'Каталог курсов', 'Преподаватели'].map((item, index) => (
                  <div key={index} className="font-manrope text-[25px] leading-[34px] text-black hover:text-accent-blue transition-colors cursor-pointer">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-manrope font-bold text-[25px] leading-[34px] text-black mb-[70px]">
                Студентам
              </h4>
              <div className="space-y-[56px]">
                {['Помощь и FAQ', 'Техническая поддержка', 'Документы об обучении', 'Подарочный сертификат'].map((item, index) => (
                  <div key={index} className="font-manrope text-[25px] leading-[34px] text-black hover:text-accent-blue transition-colors cursor-pointer">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact