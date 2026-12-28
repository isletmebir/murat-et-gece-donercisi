import { formatPrice, useMenu } from '../data/menu'
import { site } from '../data/site'

const GROUPS = [
  { type: '1', title: 'Döner' },
  { type: '2', title: 'İskender' },
  { type: '3', title: 'Kilo Et Döner' },
  { type: '99', title: 'İçecekler' },
]

export default function FiyatListesiScreen() {
  const { items, failed } = useMenu()

  return (
    <div className="menu-page">
      <div className="container menu-container">
        <div className="menu-head">
          <h1>Menü</h1>
          <a href={site.orderUrl} className="button button-red">Yemeksepeti'nden sipariş ver</a>
        </div>

        {failed && (
          <p className="menu-status" role="alert">
            Menü şu anda yüklenemedi. Güncel fiyatlar için bizi arayın: <a href={site.phoneHref}>{site.phone}</a>
          </p>
        )}
        {!items && !failed && <p className="menu-status" role="status">Menü yükleniyor…</p>}

        {items && GROUPS.map((group) => {
          const groupItems = items.filter((item) => item.type === group.type)
          if (groupItems.length === 0) return null
          return (
            <section className="menu-group" key={group.type}>
              <h2>{group.title}</h2>
              <ul>
                {groupItems.map((item, index) => (
                  <li className="menu-item" key={index}>
                    {item.image && <img src={item.image} alt="" width={128} height={96} loading="lazy" />}
                    <div className="menu-item-text">
                      <h3>{item.name}</h3>
                      {item.description && <p>{item.description}</p>}
                    </div>
                    <span className="menu-item-price">{formatPrice(item.price)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
