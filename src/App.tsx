import { useState, useEffect } from 'react'
import { Cabecera, Footer, Content, Carousel, Aside } from './component'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('inicio')

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1) || 'inicio'
      setCurrentPage(hash)
    }

    window.addEventListener('hashchange', handleHashChange)
    handleHashChange()

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <>
      <Cabecera />
      {currentPage === 'inicio' && (
        <>
          <div className="main-layout">
            <Content />
            <Aside />
          </div>
          <Footer />
        </>
      )}
      {currentPage === 'carrusel' && (
        <>
          <Carousel />
          <Footer />
        </>
      )}
      {currentPage === 'servicios' && (
        <>
          <div className="main-layout">
            <Content />
            <Aside />
          </div>
          <Footer />
        </>
      )}
      {currentPage === 'about' && (
        <>
          <div className="main-layout">
            <Content />
            <Aside />
          </div>
          <Footer />
        </>
      )}
      {currentPage === 'contacto' && (
        <>
          <div className="main-layout">
            <Content />
            <Aside />
          </div>
          <Footer />
        </>
      )}
    </>
  )
}

export default App
