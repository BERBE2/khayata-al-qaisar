'use client';

import { useState, useEffect } from 'react';
import ImageModal from '@/components/ImageModal';

export default function MenGallery() {
    const [isVisible, setIsVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState<number | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalData, setModalData] = useState<any>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const menItems = [
        {
            title: 'بدلة رسمية',
            description: 'بدلة أنيقة للعمل والمناسبات الرسمية',
            image: '🤵',
            imageUrl: 'https://cdn.discordapp.com/attachments/1334131871562600491/1407466167358066889/a756536086a05b29ca8906bc551e7e9c.jpg?ex=68cdc183&is=68cc7003&hm=99a52399b88578319869fb6b1269a774db4a095310ec905d7e301dc23448b9d7&',
            details: 'بدلة رسمية أنيقة مصنوعة من أجود الأقمشة مع خياطة دقيقة وتفاصيل مميزة. تصميم عصري يجمع بين الأناقة والراحة المهنية مع خيارات ألوان متنوعة.',
            price: 'يبدأ من 300,000 دينار'
        },
        {
            title: 'قميص كلاسيكي',
            description: 'قميص أنيق ومريح للاستخدام اليومي',
            image: '👔',
            imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=600&fit=crop',
            details: 'قميص كلاسيكي أنيق بألوان متنوعة وأقمشة مريحة للاستخدام اليومي والعمل. مصنوع من أقمشة عالية الجودة مع تصميم مريح وأنيق.',
            price: 'يبدأ من 80,000 دينار'
        },
        {
            title: 'بدلة زفاف',
            description: 'بدلة مميزة للعريس في يومه الخاص',
            image: '💼',
            imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
            details: 'بدلة زفاف مميزة وأنيقة مع تفاصيل خاصة تناسب العريس في يومه المميز. مصنوعة من أرقى الأقمشة مع خياطة يدوية دقيقة وتفاصيل فاخرة.',
            price: 'يبدأ من 400,000 دينار'
        },
        {
            title: 'جاكيت شتوي',
            description: 'جاكيت دافئ وأنيق للشتاء',
            image: '🧥',
            imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop',
            details: 'جاكيت شتوي دافئ وأنيق مع بطانة مريحة وألوان مناسبة للموسم البارد. مصنوع من أقمشة دافئة مع تصميم عصري ومريح.',
            price: 'يبدأ من 200,000 دينار'
        },
        {
            title: 'قميص صيفي',
            description: 'قميص خفيف ومريح للصيف',
            image: '👕',
            imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=600&fit=crop',
            details: 'قميص صيفي خفيف ومريح بألوان زاهية وأقمشة مناسبة للطقس الحار. تصميم أنيق مع تنفس طبيعي وراحة في الحركة.',
            price: 'يبدأ من 60,000 دينار'
        },
        {
            title: 'بدلة رياضية',
            description: 'بدلة مريحة للأنشطة الرياضية',
            image: '🏃‍♂️',
            imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop',
            details: 'بدلة رياضية مريحة وعملية للأنشطة الرياضية والتمارين مع أقمشة تنفس. تصميم رياضي عصري مع راحة في الحركة.',
            price: 'يبدأ من 100,000 دينار'
        },
        {
            title: 'بدلة كاجوال',
            description: 'بدلة أنيقة للاستخدام اليومي غير الرسمي',
            image: '👨‍💼',
            imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
            details: 'بدلة كاجوال أنيقة ومريحة للاستخدام اليومي مع خيارات ألوان متنوعة. تصميم عصري يجمع بين الأناقة والراحة.',
            price: 'يبدأ من 180,000 دينار'
        },
        {
            title: 'قميص مطرز',
            description: 'قميص أنيق مع تطريز يدوي مميز',
            image: '✨',
            imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=600&fit=crop',
            details: 'قميص أنيق مع تطريز يدوي مميز وتفاصيل فاخرة تناسب المناسبات الخاصة. مصنوع من أقمشة عالية الجودة مع تطريز يدوي دقيق.',
            price: 'يبدأ من 150,000 دينار'
        },
        {
            title: 'بدلة ثلاثية',
            description: 'بدلة ثلاثية أنيقة للمناسبات الرسمية',
            image: '🎩',
            imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop',
            details: 'بدلة ثلاثية أنيقة ومميزة للمناسبات الرسمية مع جاكيت وبنطلون وسترة. تصميم فاخر مع خياطة يدوية دقيقة وتفاصيل مميزة.',
            price: 'يبدأ من 350,000 دينار'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-blue-200 dark:border-slate-700 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <a href="/" className="text-lg sm:text-xl font-bold text-blue-800 dark:text-blue-300">
                                خياطة القيصر
                            </a>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <a href="/" className="text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    الرئيسية
                                </a>
                                <a href="/#services" className="text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    خدماتنا
                                </a>
                                <a href="/women-gallery" className="text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    معرض النساء
                                </a>
                                <a href="/men-gallery" className="text-blue-900 dark:text-blue-100 bg-blue-100 dark:bg-blue-900/20 px-3 py-2 rounded-md text-sm font-medium">
                                    معرض الرجال
                                </a>
                                <a href="/#contact" className="text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    اتصل بنا
                                </a>
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 p-2"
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
                            <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-slate-900 border-t border-blue-200 dark:border-slate-700">
                                <a href="/" className="block text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-base font-medium">
                                    الرئيسية
                                </a>
                                <a href="/#services" className="block text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-base font-medium">
                                    خدماتنا
                                </a>
                                <a href="/women-gallery" className="block text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-base font-medium">
                                    معرض النساء
                                </a>
                                <a href="/men-gallery" className="block text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-base font-medium">
                                    معرض الرجال
                                </a>
                                <a href="/#contact" className="block text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 px-3 py-2 rounded-md text-base font-medium">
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
                        <h1 className="text-4xl md:text-6xl font-bold text-blue-900 dark:text-blue-100 mb-6">
                            معرض{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                الرجال
                            </span>
                        </h1>
                        <p className="text-xl text-blue-700 dark:text-blue-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                            مجموعة من أجمل التصاميم الرجالية الأنيقة والمميزة، مصممة بعناية فائقة لتناسب جميع الأذواق والمناسبات
                        </p>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {menItems.map((item, index) => (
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
                                        <div className="hidden w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 flex items-center justify-center text-6xl">
                                            {item.image}
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                                        <div className="opacity-0 hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-slate-800/90 rounded-full p-3">
                                            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2 text-center">
                                    {item.title}
                                </h3>
                                <p className="text-blue-700 dark:text-blue-300 text-center text-sm mb-3">
                                    {item.description}
                                </p>
                                <div className="text-center">
                                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                        {item.price}
                                    </span>
                                </div>

                                <div className="mt-4 text-center">
                                    <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">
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
                    <div className={`bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-white ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '800ms' }}>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            هل أعجبك أحد التصاميم؟
                        </h2>
                        <p className="text-xl mb-8 opacity-90">
                            تواصل معنا الآن لحجز موعد أو الاستفسار عن أي تصميم
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/#contact"
                                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg"
                            >
                                احجز موعدك
                            </a>
                            <a
                                href="tel:07769592080"
                                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200"
                            >
                                اتصل بنا: 07769592080
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-blue-900 dark:bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-2xl font-bold mb-4 text-blue-200">خياطة القيصر</h3>
                            <p className="text-blue-300 mb-4">
                                متخصصون في خياطة الملابس النسائية والرجالية بأعلى مستويات الجودة والدقة
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4 text-blue-200">روابط سريعة</h4>
                            <ul className="space-y-2">
                                <li><a href="/" className="text-blue-300 hover:text-white transition-colors duration-200">الرئيسية</a></li>
                                <li><a href="/#services" className="text-blue-300 hover:text-white transition-colors duration-200">خدماتنا</a></li>
                                <li><a href="/women-gallery" className="text-blue-300 hover:text-white transition-colors duration-200">معرض النساء</a></li>
                                <li><a href="/men-gallery" className="text-blue-300 hover:text-white transition-colors duration-200">معرض الرجال</a></li>
                                <li><a href="/#contact" className="text-blue-300 hover:text-white transition-colors duration-200">اتصل بنا</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4 text-blue-200">تواصل معنا</h4>
                            <ul className="space-y-2">
                                <li className="text-blue-300">📞 07769592080</li>
                                <li className="text-blue-300">📍 كوثل، حي الأندلس، قرب مودا مول</li>
                                <li className="text-blue-300">🕒 الأحد - الخميس: 9:00 ص - 8:00 م</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-blue-700 mt-8 pt-8 text-center text-blue-300">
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
