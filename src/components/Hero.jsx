import React from 'react'

const Hero = () => {
  return (
    <div className="w-[1208px] h-[454px] flex gap-[32px]">
      <div className="flex flex-col gap-[40px] w-[563px]">
        <h1 className="font-manrope text-[70px] leading-[96px] text-black text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
          Академия Онлайн
        </h1>
        <p className="font-manrope text-[20px] leading-[27px] text-black">
          Ваш персональный путь к востребованной профессии, повышению доходов и реализации потенциала. 
          Обучение с поддержкой экспертов и трудоустройством.
        </p>
      </div>

      <div className="relative w-[613px] h-[454px] complex-shape">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 opacity-30 rounded-lg" />
        <div className="absolute top-4 right-4 w-20 h-20 bg-blue-300 rounded-full" />
        <div className="absolute bottom-4 left-4 w-24 h-24 bg-pink-300 rounded-full" />
      </div>
    </div>
  )
}

export default Hero