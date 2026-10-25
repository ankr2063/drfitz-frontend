export default function Services() {
  return (
    <section className="relative py-16 px-4 bg-gradient-to-b from-gray-50 to-lime-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-20 h-20 border-2 border-lime-400 rounded-full"></div>
          <div className="absolute top-40 right-20 w-16 h-16 border-2 border-cyan-400 rounded-lg rotate-45"></div>
          <div className="absolute bottom-32 left-1/3 w-24 h-24 border-2 border-lime-300 rounded-full"></div>
          <div className="absolute bottom-20 right-1/4 w-18 h-18 border-2 border-cyan-300 rounded-lg rotate-12"></div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          We Treat All Major Pain & Injury Conditions
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Back & Neck Pain</h3>
            <p className="text-gray-600">Office strain, posture issues</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Knee & Joint Pain</h3>
            <p className="text-gray-600">Arthritis, ACL, meniscus</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Post-Surgery Rehab</h3>
            <p className="text-gray-600">Knee/hip replacements, fractures</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Sports Injuries</h3>
            <p className="text-gray-600">Sprains, muscle tears</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Neurological Rehab</h3>
            <p className="text-gray-600">Stroke, paralysis</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Elderly Care Physiotherapy</h3>
            <p className="text-gray-600">Mobility, balance training</p>
          </div>
        </div>
        <div className="text-center">
          <a href="https://wa.me/919999999999" className="bg-gradient-to-r from-lime-500 to-cyan-500 hover:from-lime-600 hover:to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold inline-block transition-all shadow-lg transform hover:scale-105">
            Not sure what&apos;s right for you? → Chat with our physiotherapist on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}