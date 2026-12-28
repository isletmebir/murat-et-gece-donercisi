export const site = {
  phone: '+90 (364) 311 91 92',
  phoneHref: 'tel:+903643119192',
  email: 'muratetgecedoner@gmail.com',
  address: 'Çepni, İnönü Cd. 42/A 19000 Çorum',
  hours: '11:00 - 03:00',
  mapsUrl: 'https://maps.app.goo.gl/ABzMN4ue2uGgjK18A',
  orderUrl: 'https://www.yemeksepeti.com/restaurant/ot9s/murat-et-gece-donercisi-ot9s',
  instagramUrl: 'https://www.instagram.com/gecedonercisi19/',
}

export interface Review {
  name: string
  date: string
  image?: string
  body: string
}

// Google yorumları; hepsi 5 yıldız
export const reviews: Review[] = [
  { name: 'Umut Bolat', date: '2025-05-28', body: 'Çorum da şu an yiyebileceğiniz temiz ve güzel aile ortamında mekan. Döner olarak üst seviyede Çorum en leziz döneri.' },
  { name: 'Murat Üzüm', date: '2025-05-27', image: '/musteri_murat_uzum.png', body: 'Çorum için ihtiyaç olan bir hizmet sunulmuş kalite ve gerçekten etin tadı harika ilgi ve alakalı personelden dolayı da teşekkürler' },
  { name: 'Alp Aslan Türk', date: '2025-05-27', body: 'Çorum a gece gelen otelde kalacak olan bütün pazarlamacı arkadaşlara şiddetle tavsiye ederim.' },
  { name: 'Tahir Çenesiz', date: '2025-05-14', image: '/musteri_rtc.png', body: 'Açılış günü ve takip eden 2 gün döner yemeğe arkadaşlarımla gittim. Döner gerçekten harika 👏🏻👏🏻👏🏻' },
  { name: 'EMRAH Ozturk', date: '2025-05-08', body: 'Çorumda döner yenılecek tek adres derim' },
  { name: 'Azra Aslan', date: '2025-05-07', body: 'Herşey çok güzeldi hizmet de gayet güzel memnun kaldık' },
]
