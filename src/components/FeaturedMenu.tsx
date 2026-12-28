import { Link } from 'react-router'
import { formatPrice, useMenu } from '../data/menu'

const FEATURED = [
  { code: '101', name: 'Et Dürüm', image: '/et_durum.jpg' },
  { code: '102', name: 'Göbüt', image: '/gobut.jpg' },
  { code: '103', name: 'Servis Döner', image: '/servis_doner.jpg' },
  { code: '201', name: 'İskender', image: '/iskender.jpg' },
]

export default function FeaturedMenu() {
  const { items } = useMenu()

  return (
    <section className="section section-cream">
      <div className="container">
        <div className="section-head">
          <h2>Menüde ne var?</h2>
          <p>Et döner, dürüm, iskender, pide üstü, kilo işi ve geceye özel porsiyonlar. Sıcacık, doyurucu ve tam kıvamında.</p>
        </div>
        <ul className="dishes">
          {FEATURED.map((dish) => {
            const item = items?.find((i) => i.code === dish.code)
            return (
              <li key={dish.code}>
                <Link to="/fiyat-listesi" className="dish">
                  <img src={dish.image} alt="" width={800} height={600} loading="lazy" />
                  <span className="dish-name">{item?.name ?? dish.name}</span>
                  <span className="dish-price">{item ? formatPrice(item.price) : '\u00a0'}</span>
                </Link>
              </li>
            )
          })}
        </ul>
        <Link to="/fiyat-listesi" className="button button-red">Tüm menü ve fiyatlar</Link>
      </div>
    </section>
  )
}
