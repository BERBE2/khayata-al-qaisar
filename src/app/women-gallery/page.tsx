'use client';

import { useState, useEffect } from 'react';
import ImageModal from '@/components/ImageModal';

export default function WomenGallery() {
    const [isVisible, setIsVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState<number | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalData, setModalData] = useState<any>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const womenItems = [
        {
            title: 'فستان زفاف كلاسيكي',
            description: 'تصميم أنيق ومميز للعروس مع تفاصيل مطرزة رائعة',
            image: '👰‍♀️',
            imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=600&fit=crop',
            details: 'فستان زفاف أبيض أنيق مع تطريز يدوي وتفاصيل لؤلؤية، مناسب للعروس التي تبحث عن الأناقة الكلاسيكية. مصنوع من أجود الأقمشة الحريرية مع خياطة دقيقة وتفاصيل مطرزة يدوياً.',
            price: 'يبدأ من 500,000 دينار'
        },
        {
            title: 'عباءة أنيقة',
            description: 'عباءة مطرزة بأجمل التفاصيل والزخارف',
            image: '🧥',
            imageUrl: 'https://images.unsplash.com/photo-1571513722275-4b8c2c0b5b8a?w=800&h=600&fit=crop',
            details: 'عباءة أنيقة مصنوعة من أجود الأقمشة مع تطريز يدوي وتفاصيل ذهبية. تصميم عصري يجمع بين الأناقة والراحة مع خيارات ألوان متنوعة تناسب جميع الأذواق.',
            price: 'يبدأ من 150,000 دينار'
        },
        {
            title: 'فستان سهرة',
            description: 'فستان أنيق للمناسبات الخاصة والسهرات',
            image: '👗',
            imageUrl: 'https://images.unsplash.com/photo-1566479179817-c0d9ed0b5a0a?w=800&h=600&fit=crop',
            details: 'فستان سهرة أنيق بألوان متنوعة وتصاميم عصرية تناسب جميع المناسبات. مصنوع من أقمشة فاخرة مع تفاصيل لامعة وتصميم مريح.',
            price: 'يبدأ من 200,000 دينار'
        },
        {
            title: 'بدلة نسائية',
            description: 'بدلة أنيقة للعمل والمناسبات الرسمية',
            image: '👩‍💼',
            imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=600&fit=crop',
            details: 'بدلة نسائية أنيقة ومريحة للعمل والمناسبات الرسمية مع خيارات ألوان متنوعة. تصميم عصري يجمع بين الأناقة والراحة المهنية.',
            price: 'يبدأ من 120,000 دينار'
        },
        {
            title: 'فستان صيفي',
            description: 'فستان خفيف وأنيق للصيف',
            image: '🌺',
            imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=600&fit=crop',
            details: 'فستان صيفي خفيف ومريح بألوان زاهية وأقمشة مناسبة للطقس الحار. تصميم أنيق مع تفاصيل ناعمة وتنفس طبيعي.',
            price: 'يبدأ من 80,000 دينار'
        },
        {
            title: 'عباءة شتوية',
            description: 'عباءة دافئة وأنيقة للشتاء',
            image: '❄️',
            imageUrl: 'https://images.unsplash.com/photo-1571513722275-4b8c2c0b5b8a?w=800&h=600&fit=crop',
            details: 'عباءة شتوية دافئة وأنيقة مع بطانة مريحة وألوان مناسبة للموسم. مصنوعة من أقمشة دافئة مع تصميم عصري.',
            price: 'يبدأ من 180,000 دينار'
        },
        {
            title: 'فستان كوكتيل',
            description: 'فستان أنيق للحفلات والمناسبات المسائية',
            image: '🍸',
            imageUrl: 'https://images.unsplash.com/photo-1566479179817-c0d9ed0b5a0a?w=800&h=600&fit=crop',
            details: 'فستان كوكتيل أنيق ومميز للحفلات والمناسبات المسائية مع تفاصيل لامعة. تصميم جذاب مع خيارات ألوان متنوعة.',
            price: 'يبدأ من 250,000 دينار'
        },
        {
            title: 'تنورة أنيقة',
            description: 'تنورة أنيقة قابلة للتنسيق مع مختلف القمصان',
            image: '👗',
            imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=600&fit=crop',
            details: 'تنورة أنيقة بأطوال مختلفة وألوان متنوعة قابلة للتنسيق مع مختلف القمصان. تصميم عصري ومريح للاستخدام اليومي.',
            price: 'يبدأ من 60,000 دينار'
        },
        {
            title: 'فستان مودرن',
            description: 'فستان عصري بأحدث صيحات الموضة',
            image: '✨',
            imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=600&fit=crop',
            details: 'فستان عصري بأحدث صيحات الموضة وتصاميم مبتكرة تناسب المرأة العصرية. مصنوع من أقمشة عالية الجودة مع تصميم فريد.',
            price: 'يبدأ من 300,000 دينار'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50 dark:from-slate-900 dark:to-slate-800">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-pink-200 dark:border-slate-700 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <a href="/" className="text-lg sm:text-xl font-bold text-pink-800 dark:text-pink-300">
                                خياطة القيصر
                            </a>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <a href="/" className="text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    الرئيسية
                                </a>
                                <a href="/#services" className="text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    خدماتنا
                                </a>
                                <a href="/women-gallery" className="text-pink-900 dark:text-pink-100 bg-pink-100 dark:bg-pink-900/20 px-3 py-2 rounded-md text-sm font-medium">
                                    معرض النساء
                                </a>
                                <a href="/men-gallery" className="text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    معرض الرجال
                                </a>
                                <a href="/#contact" className="text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    اتصل بنا
                                </a>
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 p-2"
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
                            <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-slate-900 border-t border-pink-200 dark:border-slate-700">
                                <a href="/" className="block text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-base font-medium">
                                    الرئيسية
                                </a>
                                <a href="/#services" className="block text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-base font-medium">
                                    خدماتنا
                                </a>
                                <a href="/women-gallery" className="block text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-base font-medium">
                                    معرض النساء
                                </a>
                                <a href="/men-gallery" className="block text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-base font-medium">
                                    معرض الرجال
                                </a>
                                <a href="/#contact" className="block text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-pink-100 px-3 py-2 rounded-md text-base font-medium">
                                    اتصل بنا
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h1 className="text-4xl md:text-6xl font-bold text-pink-900 dark:text-pink-100 mb-6">
                            معرض{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600">
                                النساء
                            </span>
                        </h1>
                        <p className="text-xl text-pink-700 dark:text-pink-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                            مجموعة من أجمل التصاميم النسائية التي نفخر بها، مصممة بعناية فائقة لتناسب جميع الأذواق والمناسبات
                        </p>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {womenItems.map((item, index) => (
                            <div
                                key={index}
                                className={`bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                style={{ transitionDelay: `${index * 100}ms` }}
                                onClick={() => {
                                    setModalData(item);
                                    setModalOpen(true);
                                }}
                            >
                                {/* Image */}
                                <div className="relative mb-4 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
                                    <div className="aspect-square w-full">
                                        <img
                                            src={item.imageUrl}
                                            alt={item.title}
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.style.display = 'none';
                                                target.nextElementSibling?.classList.remove('hidden');
                                            }}
                                        />
                                        <div className="hidden w-full h-full bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900 dark:to-rose-900 flex items-center justify-center text-6xl">
                                            {item.image}
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                        <div className="opacity-0 hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-slate-800/90 rounded-full p-3">
                                            <svg className="w-6 h-6 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="text-lg font-semibold text-pink-900 dark:text-pink-100 mb-2 text-center">
                                    {item.title}
                                </h3>
                                <p className="text-pink-700 dark:text-pink-300 text-center text-sm mb-3">
                                    {item.description}
                                </p>
                                <div className="text-center">
                                    <span className="bg-gradient-to-r from-pink-600 to-rose-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                        {item.price}
                                    </span>
                                </div>

                                <div className="mt-4 text-center">
                                    <span className="text-pink-600 dark:text-pink-400 text-sm font-medium">
                                        انقر لعرض التفاصيل
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-slate-800/50">
                <div className="max-w-4xl mx-auto text-center">
                    <div className={`bg-gradient-to-r from-pink-600 to-rose-600 rounded-2xl p-12 text-white ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '800ms' }}>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            هل أعجبك أحد التصاميم؟
                        </h2>
                        <p className="text-xl mb-8 opacity-90">
                            تواصل معنا الآن لحجز موعد أو الاستفسار عن أي تصميم
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/#contact"
                                className="bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg"
                            >
                                احجز موعدك
                            </a>
                            <a
                                href="tel:07769592080"
                                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-all duration-200"
                            >
                                اتصل بنا: 07769592080
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-pink-900 dark:bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-2xl font-bold mb-4 text-pink-200">خياطة القيصر</h3>
                            <p className="text-pink-300 mb-4">
                                متخصصون في خياطة الملابس النسائية والرجالية بأعلى مستويات الجودة والدقة
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4 text-pink-200">روابط سريعة</h4>
                            <ul className="space-y-2">
                                <li><a href="/" className="text-pink-300 hover:text-white transition-colors duration-200">الرئيسية</a></li>
                                <li><a href="/#services" className="text-pink-300 hover:text-white transition-colors duration-200">خدماتنا</a></li>
                                <li><a href="/women-gallery" className="text-pink-300 hover:text-white transition-colors duration-200">معرض النساء</a></li>
                                <li><a href="/men-gallery" className="text-pink-300 hover:text-white transition-colors duration-200">معرض الرجال</a></li>
                                <li><a href="/#contact" className="text-pink-300 hover:text-white transition-colors duration-200">اتصل بنا</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4 text-pink-200">تواصل معنا</h4>
                            <ul className="space-y-2">
                                <li className="text-pink-300">📞 07769592080</li>
                                <li className="text-pink-300">📍 كوثل، حي الأندلس، قرب مودا مول</li>
                                <li className="text-pink-300">🕒 الأحد - الخميس: 9:00 ص - 8:00 م</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-pink-700 mt-8 pt-8 text-center text-pink-300">
                        <p>&copy; 2024 خياطة القيصر. جميع الحقوق محفوظة.</p>
                    </div>
                </div>
            </footer>

            {/* Image Modal */}
            {modalData && (
                <ImageModal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    image={modalData.image}
                    imageUrl={modalData.imageUrl}
                    title={modalData.title}
                    description={modalData.description}
                    details={modalData.details}
                    price={modalData.price}
                />
            )}
        </div>
    );
}
