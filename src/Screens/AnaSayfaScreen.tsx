import { Link } from 'react-router'
import Contact from '../components/Contact'
import FeaturedMenu from '../components/FeaturedMenu'
import Reviews from '../components/Reviews'
import { site } from '../data/site'

export default function AnaSayfaScreen() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>Çorum'un <em>gece</em> lezzeti</h1>
            <p>Şehir uyur, ocağımız yanar. %100 dana etinden dönerimizle her gün {site.hours} arası açığız.</p>
            <div className="actions">
              <Link to="/fiyat-listesi" className="button button-yellow">Menüyü Göster</Link>
              <a href={site.orderUrl} className="button button-outline">Yemeksepeti'nden sipariş ver</a>
            </div>
          </div>
          <img className="hero-photo" src="/ana1.jpg" alt="Murat Et Gece Dönercisi'nin gece ışıklı tabelası ve girişi" width={804} height={1000} fetchPriority="high" />
        </div>
      </section>

      <FeaturedMenu />

      <section className="section" id="hakkimizda">
        <div className="container">
          <div className="about">
            <img src="/doner_ocak.jpg" alt="Ocakta pişen yaprak dönerin bıçakla kesilişi" width={1050} height={1300} loading="lazy" />
            <div>
              <h2>Gece döneri başka olur</h2>
              <p>Murat Et Gece Dönercisi, Çorum'un kalbinde, gece geç saatlere kadar açık olan nadir dönercilerden biridir.</p>
              <dl className="promises">
                <div>
                  <dt>Lezzet garantisi</dt>
                  <dd>Taze ve özenle hazırlanan, geleneksel usul döner.</dd>
                </div>
                <div>
                  <dt>Hızlı servis</dt>
                  <dd>Yerinde sıcak servis, hızlı paket servis ve bol malzemeli dürümler.</dd>
                </div>
                <div>
                  <dt>Kolay ulaşım</dt>
                  <dd>İnönü Caddesi üzerinde, merkezi konumda.</dd>
                </div>
              </dl>
              <div className="supplier">
                <img src="/murat_et_logo.png" alt="Murat Et logosu" width={72} height={72} loading="lazy" />
                <p>Etlerimizi güvenilir tedarikçimiz <strong>Murat Et</strong>'ten temin ediyoruz.</p>
              </div>
            </div>
          </div>
          <div className="gallery">
            <img src="/ana5.jpg" alt="Pide üstü döner, soğan salatası ve ayranla kurulmuş sofra" width={1100} height={1100} loading="lazy" />
            <img src="/ana3.jpg" alt="Gece Dönercisi ekibi tezgâh arkasında" width={1100} height={1100} loading="lazy" />
            <img src="/ana4.jpg" alt="Servise hazır pide üstü döner tabakları" width={1100} height={1100} loading="lazy" />
            <img src="/ana6.jpg" alt="Dükkânın İnönü Caddesi'nden gündüz görünümü" width={1100} height={1100} loading="lazy" />
          </div>
        </div>
      </section>

      <Reviews />
      <Contact />
    </>
  )
}
