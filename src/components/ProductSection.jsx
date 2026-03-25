export default function ProductSection({ 
  title, 
  count, 
  description, 
  image, 
  imagePosition 
}) {
  const content = (
    <div className="flex-1 flex flex-col justify-center">
      <h3 className="text-3xl font-semibold text-slate-900 mb-2">
        {title}
      </h3>
      <p className="text-slate-500 text-sm font-medium mb-6">
        {count}
      </p>
      <p className="text-slate-600 text-base leading-relaxed mb-8">
        {description}
      </p>
      <div>
        <button className="inline-flex items-center gap-2 bg-slate-800 text-white px-6 py-3 rounded-lg hover:bg-slate-900 transition-colors font-medium">
          Shop Now
          <span>→</span>
        </button>
      </div>
    </div>
  )

  const imageElement = (
    <div className="flex-1">
      <img 
        src={image} 
        alt={title}
        className="w-full h-full object-cover rounded-lg"
      />
    </div>
  )

  return (
    <section className="py-12 md:py-20 bg-white border-b border-slate-100 last:border-b-0">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch`}>
          {imagePosition === 'left' ? (
            <>
              {imageElement}
              {content}
            </>
          ) : (
            <>
              {content}
              {imageElement}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
