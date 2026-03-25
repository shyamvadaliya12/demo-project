import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductSection from './components/ProductSection'
import Footer from './components/Footer'
import ContactUs from './pages/ContactUs'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const productCategories = [
    {
      id: 1,
      title: 'Cleansing Essentials',
      count: '20 Products',
      description: 'Cleansing is an essential part of any skincare routine. Our collection of gentle yet effective cleansers will help keep skin clean, hydrated, and balanced, while maintaining your skin\'s natural moisture barrier to ensure you stay hydrated throughout the day and night.',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=400&fit=crop',
      imagePosition: 'left'
    },
    {
      id: 2,
      title: 'Skin Hydration',
      count: '9 Products',
      description: 'Hydration is one of the most important steps in any skincare routine. Our hydration products are specially formulated to provide deep moisture, leaving skin soft, supple, and glowing. Hydration will help maintain skin\'s elasticity and improve overall skin health.',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=400&fit=crop',
      imagePosition: 'right'
    },
    {
      id: 3,
      title: 'Anti Aging',
      count: '5 Products',
      description: 'While using a skincare is key to fine lines and wrinkles to keep your skin youthful and smooth, anti-aging products are also important. Our anti-aging line includes serums, moisturizers and more to help reduce the appearance of fine lines and wrinkles.',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=400&fit=crop',
      imagePosition: 'left'
    },
    {
      id: 4,
      title: 'Skin Exfoliator',
      count: '7 Products',
      description: 'Skin skin literally slabs dead skin cells to reveal fresh, glowing skin underneath. Thankfully, you don\'t have to get a professional facial or treatment to get the exfoliating benefits. Exfoliating can help promote clearer skin.',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=400&fit=crop',
      imagePosition: 'right'
    }
  ]

  const handleNavigate = (page) => {
    setCurrentPage(page)
    window.scrollTo(0, 0)
  }

  return (
    <div className="bg-white min-h-screen">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />

      {currentPage === 'home' ? (
        <>
          <Hero />
          <main>
            {productCategories.map(category => (
              <ProductSection key={category.id} {...category} />
            ))}
          </main>
        </>
      ) : currentPage === 'contact' ? (
        <ContactUs />
      ) : null}

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}
