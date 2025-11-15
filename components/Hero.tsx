export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-cyan-50 to-lime-50 py-16 px-4 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-lime-400 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-cyan-400 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-lime-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-28 h-28 bg-cyan-300 rounded-full blur-2xl"></div>
      </div>
      
      {/* Geometric Shapes */}
      <div className="absolute inset-0 opacity-5">
        <svg className="absolute top-20 left-1/3 w-16 h-16 text-lime-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z"/>
        </svg>
        <svg className="absolute bottom-32 right-1/3 w-12 h-12 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
        </svg>
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get Expert Physiotherapy at Home in Delhi NCR — Pain Relief You Can Trust.
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Certified physiotherapists helping you recover faster from back pain, sports injuries, and post-surgery stiffness — in the comfort of your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://wa.me/919999999999" className="bg-lime-500 hover:bg-lime-600 text-white px-8 py-4 rounded-lg font-semibold text-center transition-colors shadow-lg">
              💬 WhatsApp Chat
            </a>
            <a href="tel:+919999999999" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-center transition-colors">
              📞 Call Now
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
            <span className="text-gray-500">Professional Photo: Dr. Anurag treating patient at home</span>
          </div>
          <div className="absolute -bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg">
            <span className="text-sm font-semibold text-green-600">Trusted by 100+ patients in Delhi NCR</span>
          </div>
        </div>
      </div>
    </section>
  )
}