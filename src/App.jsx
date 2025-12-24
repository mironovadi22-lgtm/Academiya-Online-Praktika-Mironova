import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Courses from './components/Courses'
import About from './components/About'
import Advantages from './components/Advantages'
import Teachers from './components/Teachers'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-w-[1440px] bg-white">
      <Header />
      <main className="flex flex-col items-center gap-[82px]">
        <Hero />
        <Courses />
        <About />
        <Advantages />
        <Teachers />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App