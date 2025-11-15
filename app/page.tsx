export default function Home() {
  return (
    <div className="min-h-screen bg-white">


      {/* Hero Section */}
      <section className="pt-8 lg:pt-16 pb-8 lg:pb-16 px-4 lg:px-8 bg-gradient-to-br from-cyan-50 to-lime-50">
        <div className="max-w-6xl mx-auto">
          {/* Mobile Layout */}
          <div className="lg:hidden max-w-md mx-auto text-center">
            <div className="w-full h-64 bg-gray-200 rounded-lg mb-6 flex items-center justify-center">
              <span className="text-gray-500">Full-width photo: Dr. Anurag treating patient at home</span>
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Expert Physiotherapy at Home in Delhi NCR
            </h1>
            
            <p className="text-lg text-gray-700 mb-8">
              Fast pain relief & recovery — by certified physiotherapists.
            </p>
            
            <div className="space-y-4 mb-6">
              <a href="https://wa.me/919999999999" className="flex items-center justify-center space-x-3 w-full bg-lime-500 hover:bg-lime-600 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.749"/>
                </svg>
                <span>WhatsApp Chat</span>
              </a>
              <a href="tel:+919999999999" className="flex items-center justify-center space-x-3 w-full border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-50 py-4 px-6 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
                <span>Call Now</span>
              </a>
            </div>
            
            <div className="flex justify-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span>5-Star Rated</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>Verified Physiotherapist</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                </svg>
                <span>Home Visits Available</span>
              </div>
            </div>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                Expert Physiotherapy at Home in Delhi NCR
              </h1>
              
              <p className="text-xl text-gray-700 mb-8">
                Fast pain relief & recovery — by certified physiotherapists. Professional treatment in the comfort of your home.
              </p>
              
              <div className="flex space-x-4 mb-8">
                <a href="https://wa.me/919999999999" className="flex items-center space-x-3 bg-lime-500 hover:bg-lime-600 text-white py-4 px-8 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.749"/>
                  </svg>
                  <span>WhatsApp Chat</span>
                </a>
                <a href="tel:+919999999999" className="flex items-center space-x-3 border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-50 py-4 px-8 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  <span>Call Now</span>
                </a>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <svg className="w-8 h-8 text-yellow-400 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <span className="text-sm font-semibold">5-Star Rated</span>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <svg className="w-8 h-8 text-green-500 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-sm font-semibold">Verified Physiotherapist</span>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <svg className="w-8 h-8 text-blue-500 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                  </svg>
                  <span className="text-sm font-semibold">Home Visits Available</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">Professional photo: Dr. Anurag treating patient at home</span>
              </div>
              <div className="absolute -bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg">
                <span className="text-sm font-semibold text-lime-600">Trusted by 100+ patients in Delhi NCR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pain-Based Services Grid */}
      <section id="services" className="py-12 lg:py-20 px-4 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl lg:text-3xl font-bold text-gray-900 text-center mb-8 lg:mb-16">
            What We Treat
          </h2>
          
          {/* Mobile: 2 columns */}
          <div className="lg:hidden max-w-md mx-auto grid grid-cols-2 gap-4">
            <div className="relative h-24 rounded-lg cursor-pointer hover:scale-105 transition-transform overflow-hidden" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=300&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <h3 className="font-semibold text-sm text-white text-center">Back & Neck Pain</h3>
              </div>
            </div>
            <div className="relative h-24 rounded-lg cursor-pointer hover:scale-105 transition-transform overflow-hidden" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <h3 className="font-semibold text-sm text-white text-center">Knee & Joint Pain</h3>
              </div>
            </div>
            <div className="relative h-24 rounded-lg cursor-pointer hover:scale-105 transition-transform overflow-hidden" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <h3 className="font-semibold text-sm text-white text-center">Sports Injuries</h3>
              </div>
            </div>
            <div className="relative h-24 rounded-lg cursor-pointer hover:scale-105 transition-transform overflow-hidden" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <h3 className="font-semibold text-sm text-white text-center">Post-Surgery Rehab</h3>
              </div>
            </div>
            <div className="relative h-24 rounded-lg cursor-pointer hover:scale-105 transition-transform overflow-hidden" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <h3 className="font-semibold text-sm text-white text-center">Neurological Rehab</h3>
              </div>
            </div>
            <div className="relative h-24 rounded-lg cursor-pointer hover:scale-105 transition-transform overflow-hidden" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <h3 className="font-semibold text-sm text-white text-center">Elderly Physiotherapy</h3>
              </div>
            </div>
          </div>
          
          {/* Desktop: 3 columns with descriptions */}
          <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8">
            <div className="relative h-64 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden group" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=400&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition-all"></div>
              <div className="relative z-10 text-white p-8 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl mb-4 text-center">Back & Neck Pain</h3>
                <p className="text-gray-200 text-center">Office strain, posture issues, muscle tension</p>
              </div>
            </div>
            <div className="relative h-64 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden group" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition-all"></div>
              <div className="relative z-10 text-white p-8 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl mb-4 text-center">Knee & Joint Pain</h3>
                <p className="text-gray-200 text-center">Arthritis, ACL injuries, meniscus tears</p>
              </div>
            </div>
            <div className="relative h-64 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden group" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition-all"></div>
              <div className="relative z-10 text-white p-8 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl mb-4 text-center">Sports Injuries</h3>
                <p className="text-gray-200 text-center">Sprains, muscle tears, recovery</p>
              </div>
            </div>
            <div className="relative h-64 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden group" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition-all"></div>
              <div className="relative z-10 text-white p-8 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl mb-4 text-center">Post-Surgery Rehab</h3>
                <p className="text-gray-200 text-center">Knee/hip replacements, fracture recovery</p>
              </div>
            </div>
            <div className="relative h-64 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden group" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=400&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition-all"></div>
              <div className="relative z-10 text-white p-8 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl mb-4 text-center">Neurological Rehab</h3>
                <p className="text-gray-200 text-center">Stroke recovery, paralysis treatment</p>
              </div>
            </div>
            <div className="relative h-64 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden group" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop&crop=center")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-40 transition-all"></div>
              <div className="relative z-10 text-white p-8 h-full flex flex-col justify-center">
                <h3 className="font-bold text-2xl mb-4 text-center">Elderly Care</h3>
                <p className="text-gray-200 text-center">Mobility improvement, balance training</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Social Proof */}
      <section id="testimonials" className="py-12 lg:py-20 px-4 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl lg:text-3xl font-bold text-gray-900 text-center mb-8 lg:mb-16">
            Trusted by Patients Across Delhi NCR
          </h2>
          
          {/* Mobile Layout */}
          <div className="lg:hidden max-w-md mx-auto">
            <div className="space-y-4 mb-6">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-sm">Rajesh</h4>
                    <p className="text-xs text-gray-600">Gurgaon</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700">"My back pain reduced in just 3 sessions. Highly recommended!"</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-semibold text-sm">Priya</h4>
                    <p className="text-xs text-gray-600">Noida</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700">"Professional service at home. Dr. Anurag is excellent!"</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center items-center space-x-1 mb-2">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                <span className="font-semibold">4.9</span>
              </div>
              <p className="text-sm text-gray-600">on Google Reviews</p>
            </div>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden lg:block">
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gray-300 rounded-full mr-4"></div>
                  <div>
                    <h4 className="font-bold text-lg">Rajesh Kumar</h4>
                    <p className="text-gray-600">Gurgaon, Delhi NCR</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">"My chronic back pain reduced significantly in just 3 sessions. Dr. Anurag's home visits saved me so much time and the treatment was highly professional."</p>
                <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gray-300 rounded-full mr-4"></div>
                  <div>
                    <h4 className="font-bold text-lg">Priya Sharma</h4>
                    <p className="text-gray-600">Noida, Delhi NCR</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">"After my knee surgery, Dr. Anurag helped me recover faster than expected. The convenience of home physiotherapy is unmatched."</p>
                <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gray-300 rounded-full mr-4"></div>
                  <div>
                    <h4 className="font-bold text-lg">Amit Gupta</h4>
                    <p className="text-gray-600">Delhi, Delhi NCR</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">"Excellent service for my elderly father. Dr. Anurag is patient, professional, and really knows how to handle senior patients with care."</p>
                <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
            
            <div className="text-center bg-white p-8 rounded-xl shadow-lg">
              <div className="flex justify-center items-center space-x-2 mb-4">
                <span className="text-yellow-400 text-2xl">⭐⭐⭐⭐⭐</span>
                <span className="font-bold text-3xl">4.9</span>
                <span className="text-gray-600">/5</span>
              </div>
              <p className="text-lg text-gray-600">Based on 150+ Google Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. About You */}
      <section id="about" className="py-12 lg:py-20 px-4 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl lg:text-3xl font-bold text-gray-900 text-center mb-8 lg:mb-16">
            Meet Your Physiotherapist
          </h2>
          
          {/* Mobile Layout */}
          <div className="lg:hidden max-w-md mx-auto text-center">
            <div className="w-32 h-40 bg-gray-200 rounded-lg mx-auto mb-6 flex items-center justify-center">
              <span className="text-xs text-gray-500">Dr. Anurag Photo</span>
            </div>
            
            <p className="text-gray-700 mb-6">
              I'm Anurag Kumar, a certified physiotherapist helping patients recover from pain, injuries, and surgeries — right at home.
            </p>
            
            <p className="text-gray-700 mb-6">
              I combine modern rehab methods with personalised care to help you move better, heal faster, and stay pain-free.
            </p>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4 text-lime-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>Licensed Physiotherapist</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
                <span>Home Visits in All Delhi NCR</span>
              </div>
            </div>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="text-center lg:text-left">
              <div className="w-80 h-96 bg-gray-200 rounded-xl mx-auto lg:mx-0 mb-8 flex items-center justify-center">
                <span className="text-gray-500">Professional headshot: Dr. Anurag Kumar</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Dr. Anurag Kumar
              </h3>
              
              <p className="text-xl text-gray-700 mb-6">
                I'm a certified physiotherapist with over 8 years of experience helping patients recover from pain, injuries, and surgeries — right in the comfort of their homes.
              </p>
              
              <p className="text-lg text-gray-700 mb-8">
                I combine modern rehabilitation methods with personalized care to help you move better, heal faster, and stay pain-free. My goal is to provide the same quality treatment you'd receive in a clinic, but with the convenience and comfort of home care.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-lime-50 p-4 rounded-lg">
                  <svg className="w-8 h-8 text-lime-500 mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <h4 className="font-semibold mb-1">Licensed Physiotherapist</h4>
                  <p className="text-sm text-gray-600">BPT, MPT certified</p>
                </div>
                <div className="bg-cyan-50 p-4 rounded-lg">
                  <svg className="w-8 h-8 text-cyan-500 mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  <h4 className="font-semibold mb-1">Delhi NCR Coverage</h4>
                  <p className="text-sm text-gray-600">All major areas covered</p>
                </div>
                <div className="bg-lime-50 p-4 rounded-lg">
                  <svg className="w-8 h-8 text-lime-500 mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                  </svg>
                  <h4 className="font-semibold mb-1">8+ Years Experience</h4>
                  <p className="text-sm text-gray-600">Treating all age groups</p>
                </div>
                <div className="bg-cyan-50 p-4 rounded-lg">
                  <svg className="w-8 h-8 text-cyan-500 mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <h4 className="font-semibold mb-1">500+ Patients Treated</h4>
                  <p className="text-sm text-gray-600">Successful recoveries</p>
                </div>
              </div>
              
              <a href="https://wa.me/919999999999" className="flex items-center space-x-3 bg-gradient-to-r from-lime-500 to-cyan-500 hover:from-lime-600 hover:to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.749"/>
                </svg>
                <span>Chat with Dr. Anurag</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Big CTA Section */}
      <section className="py-12 lg:py-20 px-4 lg:px-8 bg-gradient-to-r from-cyan-500 to-lime-500 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-xl lg:text-3xl font-bold mb-8 lg:mb-12">
            Ready to Book Your Session?
          </h2>
          
          {/* Mobile Layout */}
          <div className="lg:hidden max-w-md mx-auto space-y-4">
            <a href="https://wa.me/919999999999" className="flex items-center justify-center space-x-3 w-full bg-white text-cyan-600 py-4 px-6 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.749"/>
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
            <a href="tel:+919999999999" className="flex items-center justify-center space-x-3 w-full bg-white text-cyan-600 py-4 px-6 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              <span>Call Now</span>
            </a>
            <button className="flex items-center justify-center space-x-3 w-full bg-white text-cyan-600 py-4 px-6 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
              </svg>
              <span>Book Appointment</span>
            </button>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden lg:flex lg:justify-center lg:space-x-8">
            <a href="https://wa.me/919999999999" className="flex items-center space-x-3 bg-white text-cyan-600 py-6 px-12 rounded-xl font-bold text-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.749"/>
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
            <a href="tel:+919999999999" className="flex items-center space-x-3 bg-white text-cyan-600 py-6 px-12 rounded-xl font-bold text-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              <span>Call Now</span>
            </a>
            <button className="flex items-center space-x-3 bg-white text-cyan-600 py-6 px-12 rounded-xl font-bold text-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
              </svg>
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </section>

      {/* 7. Appointment Form */}
      <section id="contact" className="py-12 lg:py-20 px-4 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl lg:text-3xl font-bold text-gray-900 text-center mb-8 lg:mb-16">
            Quick Appointment Form
          </h2>
          
          {/* Mobile Layout */}
          <div className="lg:hidden max-w-md mx-auto">
            <form className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full p-4 border border-gray-300 rounded-lg text-lg" />
              <input type="tel" placeholder="Mobile Number" className="w-full p-4 border border-gray-300 rounded-lg text-lg" />
              <input type="text" placeholder="Area & Address in Delhi NCR" className="w-full p-4 border border-gray-300 rounded-lg text-lg" />
              <select className="w-full p-4 border border-gray-300 rounded-lg text-lg">
                <option>Select Pain Area</option>
                <option>Back & Neck</option>
                <option>Knee & Joint</option>
                <option>Sports Injury</option>
                <option>Post-Surgery</option>
                <option>Other</option>
              </select>
              <input type="text" placeholder="Preferred Time" className="w-full p-4 border border-gray-300 rounded-lg text-lg" />
              
              <button type="submit" className="flex items-center justify-center space-x-3 w-full bg-gradient-to-r from-lime-500 to-cyan-500 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-lime-600 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
                <span>Confirm Appointment</span>
              </button>
            </form>
            
            <p className="text-center text-sm text-gray-600 mt-4">
              <svg className="w-4 h-4 inline mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              We respond within 10–15 minutes.
            </p>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Schedule Your Home Visit
              </h3>
              <p className="text-xl text-gray-700 mb-8">
                Fill out this quick form and we'll get back to you within 15 minutes to confirm your appointment.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-lime-100 p-3 rounded-full">
                    <span className="text-2xl">✅</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Quick Response</h4>
                    <p className="text-gray-600">We confirm within 15 minutes</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-cyan-100 p-3 rounded-full">
                    <span className="text-2xl">🏡</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Home Convenience</h4>
                    <p className="text-gray-600">Treatment at your doorstep</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-lime-100 p-3 rounded-full">
                    <span className="text-2xl">👨‍⚕️</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Expert Care</h4>
                    <p className="text-gray-600">Licensed physiotherapist</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Full Name" className="p-4 border border-gray-300 rounded-lg text-lg" />
                  <input type="tel" placeholder="Mobile Number" className="p-4 border border-gray-300 rounded-lg text-lg" />
                </div>
                <input type="text" placeholder="Area & Address in Delhi NCR" className="w-full p-4 border border-gray-300 rounded-lg text-lg" />
                <select className="w-full p-4 border border-gray-300 rounded-lg text-lg">
                  <option>Select Pain Area</option>
                  <option>Back & Neck Pain</option>
                  <option>Knee & Joint Pain</option>
                  <option>Sports Injury</option>
                  <option>Post-Surgery Rehab</option>
                  <option>Neurological Rehab</option>
                  <option>Elderly Care</option>
                  <option>Other</option>
                </select>
                <input type="text" placeholder="Preferred Date & Time" className="w-full p-4 border border-gray-300 rounded-lg text-lg" />
                <textarea placeholder="Brief description of your condition (optional)" className="w-full p-4 border border-gray-300 rounded-lg text-lg h-24 resize-none"></textarea>
                
                <button type="submit" className="flex items-center justify-center space-x-3 w-full bg-gradient-to-r from-lime-500 to-cyan-500 text-white py-4 px-6 rounded-xl font-bold text-xl hover:from-lime-600 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                  <span>Confirm Appointment</span>
                </button>
              </form>
              
              <p className="text-center text-gray-600 mt-6">
                <svg className="w-4 h-4 inline mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                We respond within 10–15 minutes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <section className="py-12 lg:py-20 px-4 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl lg:text-3xl font-bold text-gray-900 text-center mb-8 lg:mb-16">
            Frequently Asked Questions
          </h2>
          
          {/* Mobile Layout */}
          <div className="lg:hidden max-w-md mx-auto space-y-4">
            <details className="bg-white p-4 rounded-lg shadow-sm">
              <summary className="font-semibold cursor-pointer">Do you cover all Delhi NCR areas?</summary>
              <p className="mt-2 text-gray-700">Yes, we cover Delhi, Gurgaon, Noida, Faridabad, Ghaziabad and all major areas.</p>
            </details>
            
            <details className="bg-white p-4 rounded-lg shadow-sm">
              <summary className="font-semibold cursor-pointer">How long is each session?</summary>
              <p className="mt-2 text-gray-700">Each session lasts 45-60 minutes depending on your condition.</p>
            </details>
            
            <details className="bg-white p-4 rounded-lg shadow-sm">
              <summary className="font-semibold cursor-pointer">What are your charges?</summary>
              <p className="mt-2 text-gray-700">Home visit charges start from ₹800 per session.</p>
            </details>
            
            <details className="bg-white p-4 rounded-lg shadow-sm">
              <summary className="font-semibold cursor-pointer">Do you bring equipment?</summary>
              <p className="mt-2 text-gray-700">Yes, we bring all necessary physiotherapy equipment to your home.</p>
            </details>
            
            <details className="bg-white p-4 rounded-lg shadow-sm">
              <summary className="font-semibold cursor-pointer">Are home visits safe for elderly patients?</summary>
              <p className="mt-2 text-gray-700">Absolutely. We specialize in safe, gentle care for elderly patients at home.</p>
            </details>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-8">
            <div className="space-y-6">
              <details className="bg-white p-6 rounded-xl shadow-sm">
                <summary className="font-bold text-lg cursor-pointer">Do you cover all Delhi NCR areas?</summary>
                <p className="mt-4 text-gray-700">Yes, we provide home physiotherapy services across Delhi, Gurgaon, Noida, Faridabad, Ghaziabad and all major areas of Delhi NCR. We ensure timely visits to all locations.</p>
              </details>
              
              <details className="bg-white p-6 rounded-xl shadow-sm">
                <summary className="font-bold text-lg cursor-pointer">How long is each session?</summary>
                <p className="mt-4 text-gray-700">Each physiotherapy session typically lasts 45-60 minutes, depending on your specific condition and treatment requirements. We ensure adequate time for proper assessment and treatment.</p>
              </details>
              
              <details className="bg-white p-6 rounded-xl shadow-sm">
                <summary className="font-bold text-lg cursor-pointer">What are your charges?</summary>
                <p className="mt-4 text-gray-700">Our home visit charges start from ₹800 per session. Pricing may vary based on location, condition complexity, and treatment duration. Contact us for detailed pricing.</p>
              </details>
            </div>
            
            <div className="space-y-6">
              <details className="bg-white p-6 rounded-xl shadow-sm">
                <summary className="font-bold text-lg cursor-pointer">Do you bring equipment?</summary>
                <p className="mt-4 text-gray-700">Yes, we bring all necessary physiotherapy equipment to your home including exercise bands, therapy balls, TENS units, and other specialized equipment as needed for your treatment.</p>
              </details>
              
              <details className="bg-white p-6 rounded-xl shadow-sm">
                <summary className="font-bold text-lg cursor-pointer">Are home visits safe for elderly patients?</summary>
                <p className="mt-4 text-gray-700">Absolutely. We specialize in safe, gentle care for elderly patients at home. Our treatments are designed considering age-related factors and mobility limitations.</p>
              </details>
              
              <details className="bg-white p-6 rounded-xl shadow-sm">
                <summary className="font-bold text-lg cursor-pointer">How do I book an appointment?</summary>
                <p className="mt-4 text-gray-700">You can book through WhatsApp, call us directly, or fill out our online form. We confirm appointments within 15 minutes and can often accommodate same-day visits.</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="py-8 lg:py-16 px-4 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          {/* Mobile Layout */}
          <div className="lg:hidden text-center">
            <div className="space-y-2 mb-6">
              <p>📍 Delhi NCR</p>
              <p>📞 +91-99999-99999</p>
              <p>💬 WhatsApp Chat</p>
              <p>🕒 7 AM – 9 PM</p>
            </div>
            
            <div className="flex justify-center space-x-4 text-sm text-gray-400">
              <a href="#" className="hover:text-white">About</a>
              <a href="#" className="hover:text-white">Services</a>
              <a href="#" className="hover:text-white">Privacy Policy</a>
            </div>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-4 lg:gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">DrFitz Physiotherapy</h3>
              <p className="text-gray-300 mb-6">Expert physiotherapy services at your doorstep across Delhi NCR. Professional, convenient, and effective treatment.</p>
              <div className="flex space-x-4">
                <a href="https://wa.me/919999999999" className="flex items-center justify-center bg-lime-500 hover:bg-lime-600 text-white p-3 rounded-lg transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.749"/>
                  </svg>
                </a>
                <a href="tel:+919999999999" className="flex items-center justify-center bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded-lg transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Services</h4>
              <div className="space-y-3 text-gray-300">
                <a href="#" className="block hover:text-white">Back & Neck Pain</a>
                <a href="#" className="block hover:text-white">Knee & Joint Pain</a>
                <a href="#" className="block hover:text-white">Sports Injuries</a>
                <a href="#" className="block hover:text-white">Post-Surgery Rehab</a>
                <a href="#" className="block hover:text-white">Elderly Care</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <div className="space-y-3 text-gray-300">
                <a href="#about" className="block hover:text-white">About Dr. Anurag</a>
                <a href="#testimonials" className="block hover:text-white">Patient Reviews</a>
                <a href="#contact" className="block hover:text-white">Book Appointment</a>
                <a href="#" className="block hover:text-white">Privacy Policy</a>
                <a href="#" className="block hover:text-white">Terms of Service</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Contact Info</h4>
              <div className="space-y-3 text-gray-300">
                <p>📍 Delhi NCR (All Areas)</p>
                <p>📞 +91-99999-99999</p>
                <p>✉️ info@drfitzphysio.com</p>
                <p>🕒 7 AM – 9 PM (7 Days)</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2024 DrFitz Physiotherapy. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Sticky WhatsApp Button - Mobile Only */}
      <div className="fixed bottom-4 right-4 z-50 lg:hidden">
        <a href="https://wa.me/919999999999" className="flex items-center justify-center bg-lime-500 hover:bg-lime-600 text-white p-4 rounded-full shadow-lg transition-all transform hover:scale-110">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.749"/>
          </svg>
        </a>
      </div>
    </div>
  )
}