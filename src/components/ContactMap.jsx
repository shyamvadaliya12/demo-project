export default function ContactMap() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden h-full min-h-96">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.9606563000847!2d-80.1374848!3d26.0599873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9a5c5c5c5c5cd%3A0x1234567890!2s6847%20Sterling%20Rd%2C%20Dania%20FL!5e0!3m2!1sen!2sus!4v1234567890"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '400px' }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Magnet Beauty Store Location"
      />
    </div>
  )
}
