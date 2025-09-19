'use client';

import { useState } from 'react';

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-amber-200 dark:border-slate-700 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-lg sm:text-xl font-bold text-amber-800 dark:text-amber-300">
                خياطة القيصر
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#" className="text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  الرئيسية
                </a>
                <a href="#services" className="text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  خدماتنا
                </a>
                <a href="/women-gallery" className="text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  معرض النساء
                </a>
                <a href="/men-gallery" className="text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  معرض الرجال
                </a>
                <a href="#contact" className="text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  اتصل بنا
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-slate-900 border-t border-amber-200 dark:border-slate-700">
                <a href="#" className="block text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-base font-medium">
                  الرئيسية
                </a>
                <a href="#services" className="block text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-base font-medium">
                  خدماتنا
                </a>
                <a href="/women-gallery" className="block text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-base font-medium">
                  معرض النساء
                </a>
                <a href="/men-gallery" className="block text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-base font-medium">
                  معرض الرجال
                </a>
                <a href="#contact" className="block text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 px-3 py-2 rounded-md text-base font-medium">
                  اتصل بنا
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 dark:text-amber-100 mb-4 sm:mb-6">
              مرحباً بك في{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                خياطة القيصر
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-amber-700 dark:text-amber-300 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
              نحن متخصصون في خياطة الملابس النسائية والرجالية بأعلى مستويات الجودة والدقة
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <a href="#contact" className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:from-amber-700 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl text-center">
                احجز موعدك
              </a>
              <a href="#services" className="border-2 border-amber-300 dark:border-amber-600 text-amber-700 dark:text-amber-300 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-all duration-200 text-center">
                خدماتنا
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 dark:text-amber-100 mb-4">
              خدماتنا المتميزة
            </h2>
            <p className="text-base sm:text-lg text-amber-700 dark:text-amber-300 max-w-2xl mx-auto px-4">
              نقدم خدمات خياطة متخصصة بأعلى مستويات الجودة والدقة
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: 'خياطة نسائية',
                description: 'تصميم وخياطة فساتين، عباءات، وملابس نسائية بأحدث الموضات',
                icon: '👗'
              },
              {
                title: 'خياطة رجالية',
                description: 'خياطة بدلات، قمصان، وملابس رجالية أنيقة ومميزة',
                icon: '👔'
              },
              {
                title: 'تعديل الملابس',
                description: 'تعديل وتفصيل الملابس الجاهزة لتناسب مقاساتك بدقة',
                icon: '✂️'
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="text-4xl mb-4 text-center">{service.icon}</div>
                <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-100 mb-3 text-center">
                  {service.title}
                </h3>
                <p className="text-amber-700 dark:text-amber-300 text-center leading-relaxed">
                  {service.description}
                </p>
                {hoveredCard === index && (
                  <div className="mt-4 h-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full transform scale-x-100 transition-transform duration-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-slate-800 dark:to-slate-700">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 dark:text-amber-100 mb-4">
              تواصل معنا
            </h2>
            <p className="text-base sm:text-lg text-amber-700 dark:text-amber-300 max-w-2xl mx-auto px-4">
              نحن هنا لخدمتك في أي وقت. تواصل معنا لحجز موعد أو الاستفسار عن خدماتنا
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-100 mb-4">
                  معلومات الاتصال
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="text-amber-700 dark:text-amber-300 font-medium">الهاتف</p>
                      <a href="tel:07769592080" className="text-amber-900 dark:text-amber-100 font-semibold hover:underline">
                        07769592080
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p className="text-amber-700 dark:text-amber-300 font-medium">العنوان</p>
                      <p className="text-amber-900 dark:text-amber-100">
                        كوثل، حي الأندلس، قرب مودا مول
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🕒</span>
                    <div>
                      <p className="text-amber-700 dark:text-amber-300 font-medium">ساعات العمل</p>
                      <p className="text-amber-900 dark:text-amber-100">
                        الأحد - الخميس: 9:00 ص - 8:00 م<br />
                        الجمعة - السبت: 10:00 ص - 6:00 م
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-100 mb-4">
                  موقعنا على الخريطة
                </h3>
                <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🗺️</div>
                    <p className="text-amber-700 dark:text-amber-300">
                      كوثل، حي الأندلس، قرب مودا مول
                    </p>
                    <a
                      href="https://maps.google.com/?q=كوثل+حي+الأندلس+مودا+مول"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors duration-200"
                    >
                      فتح في خرائط جوجل
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-100 mb-4">
                أرسل لنا رسالة
              </h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-amber-700 dark:text-amber-300 font-medium mb-2">
                    الاسم
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-amber-300 dark:border-amber-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="أدخل اسمك"
                  />
                </div>
                <div>
                  <label className="block text-amber-700 dark:text-amber-300 font-medium mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-amber-300 dark:border-amber-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="أدخل رقم هاتفك"
                  />
                </div>
                <div>
                  <label className="block text-amber-700 dark:text-amber-300 font-medium mb-2">
                    نوع الخدمة
                  </label>
                  <select className="w-full px-4 py-2 border border-amber-300 dark:border-amber-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent dark:bg-slate-700 dark:text-white">
                    <option>خياطة نسائية</option>
                    <option>خياطة رجالية</option>
                    <option>تعديل الملابس</option>
                    <option>استشارة تصميم</option>
                  </select>
                </div>
                <div>
                  <label className="block text-amber-700 dark:text-amber-300 font-medium mb-2">
                    الرسالة
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-amber-300 dark:border-amber-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="اكتب رسالتك هنا..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-amber-700 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  إرسال الرسالة
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 dark:bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-amber-200">خياطة القيصر</h3>
              <p className="text-amber-300 mb-4">
                متخصصون في خياطة الملابس النسائية والرجالية بأعلى مستويات الجودة والدقة
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-amber-200">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-amber-300 hover:text-white transition-colors duration-200">الرئيسية</a></li>
                <li><a href="#services" className="text-amber-300 hover:text-white transition-colors duration-200">خدماتنا</a></li>
                <li><a href="/women-gallery" className="text-amber-300 hover:text-white transition-colors duration-200">معرض النساء</a></li>
                <li><a href="/men-gallery" className="text-amber-300 hover:text-white transition-colors duration-200">معرض الرجال</a></li>
                <li><a href="#contact" className="text-amber-300 hover:text-white transition-colors duration-200">اتصل بنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-amber-200">تواصل معنا</h4>
              <ul className="space-y-2">
                <li className="text-amber-300">📞 07769592080</li>
                <li className="text-amber-300">📍 كوثل، حي الأندلس، قرب مودا مول</li>
                <li className="text-amber-300">🕒 الأحد - الخميس: 9:00 ص - 8:00 م</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-amber-700 mt-8 pt-8 text-center text-amber-300">
            <p>&copy; 2024 خياطة القيصر. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
