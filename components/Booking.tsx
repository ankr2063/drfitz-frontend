export default function Booking() {
  return (
    <section className="relative py-16 px-4 bg-gradient-to-r from-cyan-600 via-lime-600 to-cyan-700 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-lime-300 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-cyan-300 rounded-full blur-xl"></div>
      </div>
      
      {/* Geometric Elements */}
      <div className="absolute inset-0 opacity-5">
        <svg className="absolute top-20 right-20 w-20 h-20 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
        </svg>
      </div>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">
          Book Your Session Now — Home Visits Available Today
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="flex flex-col gap-4 mb-6">
              <a href="tel:+919999999999" className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg transform hover:scale-105">
                📞 Call Now
              </a>
              <a href="https://wa.me/919999999999" className="bg-lime-500 hover:bg-lime-600 px-8 py-4 rounded-lg font-semibold transition-all shadow-lg transform hover:scale-105">
                💬 WhatsApp Chat
              </a>
            </div>
          </div>
          <div className="bg-white text-gray-900 p-6 rounded-lg">
            <h3 className="font-semibold mb-4">Quick Appointment Form</h3>
            <form className="space-y-3">
              <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg" />
              <input type="tel" placeholder="Phone Number" className="w-full p-3 border rounded-lg" />
              <input type="text" placeholder="Address in Delhi NCR" className="w-full p-3 border rounded-lg" />
              <input type="text" placeholder="Pain Area" className="w-full p-3 border rounded-lg" />
              <button type="submit" className="w-full bg-gradient-to-r from-cyan-600 to-lime-600 text-white py-3 rounded-lg font-semibold hover:from-cyan-700 hover:to-lime-700 transition-all shadow-lg transform hover:scale-105">
                Book Appointment
              </button>
            </form>
            <p className="text-sm text-gray-600 mt-4 text-center">
              We&apos;ll confirm your appointment within 15 minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}