import { useEffect, useState } from 'react'
import Papa from 'papaparse'

// Menü ve fiyatlar bu Google E-Tablosundan okunur; fiyat değişince siteyi yeniden yayınlamak gerekmez.
const SHEET_URL =
  'https://docs.google.com/spreadsheets/d/1zaJdEx00dJXki_iVEpzFhuC4XEVz-88QuawicbS1jB4/export?format=csv'

const IMAGES: Record<string, string> = {
  '101': '/et_durum.jpg',
  '102': '/gobut.jpg',
  '103': '/servis_doner.jpg',
  '201': '/iskender.jpg',
  '301': '/servis_doner.jpg',
}

export interface MenuItem {
  name: string
  description: string
  price: number
  type: string
  code: string
  image?: string
}

let request: Promise<MenuItem[]> | null = null

async function fetchMenu(): Promise<MenuItem[]> {
  const response = await fetch(SHEET_URL)
  if (!response.ok) throw new Error(`Menü alınamadı: ${response.status}`)
  const { data } = Papa.parse<Record<string, string>>(await response.text(), {
    header: true,
    skipEmptyLines: true,
  })
  return data
    .filter((row) => row['Ürün Adı'])
    .map((row) => ({
      name: row['Ürün Adı'],
      description: row['Açıklama'] ?? '',
      price: Number.parseInt(row['Fiyat']),
      type: row['Ürün Tipi'],
      code: row['Görsel Kodu'],
      image: IMAGES[row['Görsel Kodu']],
    }))
}

export function useMenu() {
  const [items, setItems] = useState<MenuItem[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    request ??= fetchMenu()
    request
      .then((menu) => active && setItems(menu))
      .catch((error) => {
        console.error(error)
        request = null
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [])

  return { items, failed }
}

export const formatPrice = (price: number) =>
  Number.isNaN(price) ? '' : `${price.toLocaleString('tr-TR')} ₺`
