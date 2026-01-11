import MainLayout from './components/layout/MainLayout'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import About from './components/sections/About'
import Support from './components/sections/Support'
import Contact from './components/sections/Contact'

function App() {
  return (
    <MainLayout>
      <Hero />
      <Services />
      <About />
      <Support />
      <Contact />
    </MainLayout>
  )
}

export default App
