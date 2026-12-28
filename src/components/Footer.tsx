import { FaInstagram } from 'react-icons/fa'
import { site } from '../data/site'
import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Wordmark />
          <a className="footer-social" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            <FaInstagram aria-hidden /> gecedonercisi19
          </a>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Murat Et Gece Dönercisi</span>
          <a className="footer-credit" href="https://megriva.com" target="_blank" rel="noopener">
            Megriva Yazılım
          </a>
        </div>
      </div>
    </footer>
  )
}
