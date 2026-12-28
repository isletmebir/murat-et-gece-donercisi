import { FaStar } from 'react-icons/fa'
import { reviews } from '../data/site'

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Reviews() {
  return (
    <section className="section" id="yorumlar">
      <div className="container">
        <div className="section-head">
          <h2>Müşterilerimiz ne diyor?</h2>
        </div>
        <ul className="reviews">
          {reviews.map((review) => (
            <li className="review" key={review.name}>
              <div className="stars" role="img" aria-label="5 üzerinden 5 yıldız">
                {[1, 2, 3, 4, 5].map((n) => <FaStar key={n} aria-hidden />)}
              </div>
              <p>{review.body}</p>
              <div className="review-author">
                {review.image
                  ? <img src={review.image} alt="" width={44} height={44} loading="lazy" />
                  : <span className="review-initial" aria-hidden>{review.name.charAt(0)}</span>}
                <div>
                  <strong>{review.name}</strong>
                  <time dateTime={review.date}>{formatDate(review.date)}</time>
                </div>
                <img className="review-google" src="/google-logo.png" alt="Google yorumu" width={22} height={22} loading="lazy" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
