import { FacebookLogo } from './FacebookLogo';
import { InstagramLogo } from './InstagramLogo';

export const Footer = () => {
  // Obtenemos el año actual para el copyright
  const anio_actual = new Date().getFullYear()

  // Estilos del footer
  const estilos_footer = `
  .footer {
    background: #0d3a1c;
    color: #fff;
    text-align: center;
    padding: 2rem 1rem;
    margin-top: auto;
    border-top: 4px solid #1e5f3a;
    width: 100%;
  }

  .footer p {
    margin: 0.5rem 0;
    font-size: 0.95rem;
  }

  .footer h3 {
    color: #fff;
    font-weight: 700;
  }

  .footer-social {
    margin: 1rem 0;
  }

  .footer-social a {
    display: inline-block;
    margin: 0 0.8rem;
    width: 35px;
    height: 35px;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  .footer-social a:hover {
    transform: translateY(-3px);
  }

  .footer-links {
    margin: 1.5rem 0;
  }

  .footer-links a {
    color: #ddd;
    text-decoration: none;
    margin: 0 1rem;
    transition: all 0.3s ease;
  }

  .footer-links a:hover {
    color: #90ee90;
  }

  @media (max-width: 768px) {
    .footer {
      padding: 1.5rem 1rem;
    }

    .footer-social a {
      margin: 0 0.5rem;
      width: 30px;
      height: 30px;
      line-height: 30px;
      font-size: 0.8rem;
    }

    .footer-links a {
      display: block;
      margin: 0.5rem 0;
    }

    .footer p {
      font-size: 0.85rem;
    }
  }

  @media (max-width: 480px) {
    .footer {
      padding: 1rem;
    }

    .footer h3 {
      font-size: 1.2rem;
      margin-bottom: 0.5rem;
    }

    .footer p {
      font-size: 0.8rem;
      margin: 0.25rem 0;
    }

    .footer-social {
      margin: 0.8rem 0;
    }

    .footer-social a {
      margin: 0 0.4rem;
      width: 28px;
      height: 28px;
      line-height: 28px;
    }

    .footer-links a {
      font-size: 0.8rem;
    }
  }
`

  return (

    <>
      <style>{estilos_footer}</style>
      <footer className="footer">
        <div>
          <h3>IES CURA VALERA</h3>
          <p>Instituto educativo dedicado a la excelencia académica</p>
        </div>

        <div className="footer-social">
          <a href="https://www.facebook.com/pages/IES%20Cura%20Valera/115645025115521/#" title="Facebook"><FacebookLogo /></a>
          <a href="https://www.instagram.com/ies_curavalera/" title="Instagram"><InstagramLogo /></a>
        </div>

        <div className="footer-links">
          <a href="#inicio">Inicio</a>
          <a href="#programas">Programas</a>
          <a href="#contacto">Contacto</a>
          <a href="#privacidad">Privacidad</a>
        </div>

        <p>&copy; {anio_actual} Instituto Educativo. Todos los derechos reservados.</p>
      </footer>
    </>
  )
}
