import { useState } from 'react'
import headerImage from '../assets/imagen_insti.jpg'

export const Cabecera = () => {
  const [menuOpen] = useState(false)

  const headerStyles = `
  .header {
    background-size: cover;
    background-position: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    position: fixed;
    top: 0;
    z-index: 100;
    padding: 4rem 0;
    width: 100%;
    min-height: 200px;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
  }

  .header::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1;
  }

  .header-container {
    width: 100%;
    height: 100%;
    padding: 0 1rem;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    max-width: 1200px;
    margin: 0 auto;
    position: relative;
    z-index: 2;
  }

  .header-logo {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    text-decoration: none;
    cursor: pointer;
    flex-shrink: 0;
  }

  .header-logo img {
    height: 120px;
    width: 120px;
    object-fit: contain;
    filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.2));
  }

  .header-logo-text {
    color: white;
    font-size: 3rem;
    font-weight: 700;
    letter-spacing: 1px;
    white-space: nowrap;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  }

  .header-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    object-fit: cover;
    width: 100%;
    height: 100%;
    z-index: 0;
  }

  @media (max-width: 768px) {
    .header {
      padding: 2rem 0;
      min-height: 150px;
    }

    .header-logo {
      gap: 0.75rem;
    }

    .header-logo img {
      height: 80px;
      width: 80px;
    }

    .header-logo-text {
      font-size: 1.8rem;
    }

    #root {
      padding-top: 180px;
    }
  }

  @media (max-width: 480px) {
    .header {
      padding: 0.8rem 0;
      min-height: 100px;
    }

    .header-logo-text {
      font-size: 1rem;
      letter-spacing: 0;
    }

    #root {
      padding-top: 140px;
    }
  }
`

  const navbarStyles = `
  .navbar {
    background: linear-gradient(135deg, #1e5f3a 0%, #155a2e 100%);
    border-bottom: 2px solid #0d3a1c;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    position: fixed;
    top: 200px;
    left: 0;
    right: 0;
    z-index: 99;
    width: 100%;
    height: auto;
    padding: 0.5rem 0;
  }

  .navbar-container {
    width: 100%;
    max-width: 1200px;
    padding: 0 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
    position: relative;
  }

  .navbar-nav {
    display: flex !important;
    flex-direction: row !important;
    gap: 1.5rem !important;
    align-items: center !important;
    margin: 0 !important;
    padding: 0 !important;
    list-style: none !important;
    width: auto !important;
    justify-content: center !important;
    flex-wrap: nowrap !important;
  }

  .navbar-link {
    color: white !important;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.3s ease;
    padding: 0.4rem 0 !important;
    border-bottom: 2px solid transparent;
    display: inline-block !important;
    white-space: nowrap;
    margin: 0 !important;
  }

  .navbar-link:hover {
    color: #90ee90 !important;
    border-bottom-color: #90ee90;
  }

  .navbar-toggle {
    display: none;
  }

  @media (max-width: 1024px) {
    .navbar-nav {
      gap: 1rem !important;
    }

    .navbar-link {
      font-size: 0.8rem !important;
    }
  }

  @media (max-width: 768px) {
    .navbar {
      top: 165px;
      padding: 0.3rem 0;
    }

    .navbar-container {
      padding: 0 0.5rem;
    }
    
    .navbar-nav {
      gap: 0.5rem !important;
      flex-wrap: wrap !important;
    }
    
    .navbar-link {
      font-size: 0.65rem !important;
      padding: 0.2rem 0.3rem !important;
    }
  }

  @media (max-width: 480px) {
    .navbar {
      top: 140px;
      padding: 0.25rem 0;
      height: auto;
    }

    .navbar-container {
      padding: 0 0.3rem;
      width: 100%;
    }

    .navbar-nav {
      gap: 0.3rem !important;
      flex-wrap: wrap !important;
      padding: 0.3rem 0 !important;
    }
    
    .navbar-link {
      font-size: 0.55rem !important;
      padding: 0.15rem 0.2rem !important;
      border: none !important;
    }

    .navbar-link:hover {
      color: #90ee90 !important;
      background-color: rgba(30, 95, 58, 0.6) !important;
      border-radius: 3px;
    }
  }
`

  return (
    <>
      <style>{headerStyles}</style>
      <style>{navbarStyles}</style>
      
      {/* Header con Logo y Nombre */}
      <header className="header" style={{ backgroundImage: `url(${headerImage})` }}>
        <img src={headerImage} alt="background" className="header-bg" />
        <div className="header-container">
          <div className="header-logo">
            <span className="header-logo-text">IES CURA VALERA</span>
          </div>
        </div>
      </header>

      {/* Navbar con Navegación */}
      <nav className="navbar">
        <div className="navbar-container">
          <ul className={`navbar-nav ${menuOpen ? 'active' : ''}`}>
            <li><a href="#inicio" className="navbar-link">Inicio</a></li>
            <li><a href="#carrusel" className="navbar-link">Carrusel</a></li>
            <li><a href="#servicios" className="navbar-link">Servicios</a></li>
            <li><a href="#about" className="navbar-link">Sobre Nosotros</a></li>
            <li><a href="#contacto" className="navbar-link">Contacto</a></li>
          </ul>
        </div>
      </nav>
    </>
  )
}
