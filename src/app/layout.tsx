import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Estienne Bakery - Luxury Pastries & Artisan Breads',
  description: 'Discover the finest selection of artisan pastries, luxury cakes, and freshly baked breads at Estienne Bakery. Order now for the ultimate culinary experience.',
  keywords: 'bakery, pastries, luxury, artisan, bread, cakes, croissants, French pastries',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}