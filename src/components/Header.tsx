import { FaPhoneAlt } from 'react-icons/fa'
import { Link } from 'react-router'
import { site } from '../data/site'
import Wordmark from './Wordmark'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" aria-label="Murat Et Gece Dönercisi ana sayfa">
          <Wordmark />
        </Link>
        <nav className="nav" aria-label="Ana menü">
          <Link to="/fiyat-listesi">Menü</Link>
          <Link className="nav-wide" to="/" state={{ section: 'hakkimizda' }}>Hakkımızda</Link>
          <Link className="nav-wide" to="/" state={{ section: 'yorumlar' }}>Yorumlar</Link>
          <Link to="/" state={{ section: 'iletisim' }}>İletişim</Link>
          <a className="button button-yellow nav-call" href={site.phoneHref} aria-label={`Ara: ${site.phone}`}>
            <FaPhoneAlt aria-hidden /> <span>Hemen Ara</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
