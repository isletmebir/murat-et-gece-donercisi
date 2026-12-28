import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import { site } from '../data/site'

export default function Contact() {
  return (
    <section className="section section-raised" id="iletisim">
      <div className="container contact">
        <div>
          <h2>Lezzet durağımız İnönü Caddesi'nde</h2>
          <ul className="contact-list">
            <li>
              <FaClock aria-hidden />
              <strong>Her gün {site.hours}</strong>
            </li>
            <li>
              <FaMapMarkerAlt aria-hidden />
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address}</a>
            </li>
            <li>
              <FaPhoneAlt aria-hidden />
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li>
              <FaEnvelope aria-hidden />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
          <a className="button button-yellow" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Yol tarifi al</a>
        </div>
        <iframe
          title="Murat Et Gece Dönercisi haritadaki konumu"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.664399812196!2d34.9484906!3d40.5459969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40872b99d647ca71%3A0xaf2de60f9949add2!2sMURAT%20ET%20GECE%20D%C3%96NERC%C4%B0S%C4%B0!5e0!3m2!1str!2str!4v1716210060752!5m2!1str!2str"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}
