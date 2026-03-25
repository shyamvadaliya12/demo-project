import { useState } from 'react'
import ContactHero from '../components/ContactHero'
import ContactInfoCards from '../components/ContactInfoCards'
import ContactForm from '../components/ContactForm'
import ContactMap from '../components/ContactMap'

export default function ContactUs() {
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleFormSubmit = () => {
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 3000)
  }

  return (
    <main className="bg-white">
      <ContactHero />
      <ContactInfoCards />
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ContactForm onSubmit={handleFormSubmit} />
            <ContactMap />
          </div>
        </div>
      </section>
    </main>
  )
}
