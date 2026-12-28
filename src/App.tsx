import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router'
import AnaSayfaScreen from './Screens/AnaSayfaScreen'
import FiyatListesiScreen from './Screens/FiyatListesiScreen'
import Header from './components/Header'
import Footer from './components/Footer'

// Sayfa değişince başa, menüden bir bölüm seçilince o bölüme kaydırır.
function ScrollManager() {
  const { key, pathname, state } = useLocation()
  useEffect(() => {
    const section = (state as { section?: string } | null)?.section
    const target = section && document.getElementById(section)
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [key, pathname, state])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<AnaSayfaScreen />} />
          <Route path="/fiyat-listesi" element={<FiyatListesiScreen />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  )
}
