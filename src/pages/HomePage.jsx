import Hero from '../components/Hero'
import FeaturedProducts from '../components/FeaturedProducts'
import { BannerRow, IconBoxes, Testimonials, CustomerFavorites } from '../components/Sections'
import { products } from '../data/products'

export default function HomePage() {
  return (
    <>
      <Hero />
      <IconBoxes />
      <FeaturedProducts />
      <BannerRow />
      <CustomerFavorites products={products} />
      <Testimonials />
    </>
  )
}
