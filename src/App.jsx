import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PageNotFound from './components/PageNotFound'

const App = () => {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) return savedTheme === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    const handlePathChange = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handlePathChange)
    return () => window.removeEventListener('popstate', handlePathChange)
  }, [])

  if (path === '/page-not-found') {
    return (
      <div className="app-root min-h-screen transition-colors duration-300">
        <Navbar isDark={isDark} setIsDark={setIsDark} />
        <PageNotFound />
      </div>
    )
  }

  return (
    <div className="app-root min-h-screen transition-colors duration-300">
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <main className="app-main mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-20 pt-10 md:gap-24 md:px-10 md:pt-14">
        <Hero />
        <About/>
        <Projects />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App
