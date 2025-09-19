'use client';

import { useState, useEffect } from 'react';

export default function About() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <a href="/" className="text-xl font-bold text-slate-800 dark:text-white">
                                TailorBook
                            </a>
                        </div>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <a href="/" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    الرئيسية
                                </a>
                                <a href="#" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    الخدمات
                                </a>
                                <a href="/about" className="text-blue-600 dark:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">
                                    من نحن
                                </a>
                                <a href="#" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                    اتصل بنا
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                            من{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                                نحن
                            </span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                            نحن فريق من المطورين والمصممين المتحمسين لإنشاء تجارب رقمية استثنائية
                        </p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-slate-800/50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                                قصتنا
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                                بدأت رحلتنا في عام 2020 مع رؤية بسيطة: إنشاء منصات رقمية تجمع بين الجمال والوظائف.
                                اليوم، نحن فخورون بخدمة آلاف العملاء حول العالم.
                            </p>
                            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                                نؤمن بأن التكنولوجيا يجب أن تكون في خدمة الإنسان، وليس العكس.
                                لذلك نركز على تجربة المستخدم في كل مشروع نعمل عليه.
                            </p>
                        </div>
                        <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                            <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-2xl p-8 h-80 flex items-center justify-center">
                                <div className="text-6xl">🚀</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            قيمنا
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                            المبادئ التي نؤمن بها ونطبقها في كل مشروع
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'الابتكار',
                                description: 'نبحث دائماً عن طرق جديدة ومبتكرة لحل المشاكل',
                                icon: '💡',
                                color: 'from-yellow-400 to-orange-500'
                            },
                            {
                                title: 'الجودة',
                                description: 'نلتزم بأعلى معايير الجودة في كل ما نقدمه',
                                icon: '⭐',
                                color: 'from-blue-400 to-blue-600'
                            },
                            {
                                title: 'التعاون',
                                description: 'نؤمن بقوة الفريق والعمل الجماعي',
                                icon: '🤝',
                                color: 'from-green-400 to-green-600'
                            }
                        ].map((value, index) => (
                            <div
                                key={index}
                                className={`bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                style={{ transitionDelay: `${index * 200}ms` }}
                            >
                                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-full flex items-center justify-center text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 text-center">
                                    {value.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-300 text-center leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-slate-800/50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            فريقنا
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                            الأشخاص المبدعون الذين يجعلون كل شيء ممكناً
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: 'أحمد محمد', role: 'مطور رئيسي', avatar: '👨‍💻' },
                            { name: 'فاطمة علي', role: 'مصممة UI/UX', avatar: '👩‍🎨' },
                            { name: 'محمد حسن', role: 'مطور Frontend', avatar: '👨‍💻' },
                            { name: 'سارة أحمد', role: 'مديرة المشاريع', avatar: '👩‍💼' }
                        ].map((member, index) => (
                            <div
                                key={index}
                                className={`bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer text-center ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                style={{ transitionDelay: `${index * 150}ms` }}
                            >
                                <div className="text-4xl mb-4">{member.avatar}</div>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                                    {member.name}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-300">
                                    {member.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <div className={`bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '800ms' }}>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            هل تريد العمل معنا؟
                        </h2>
                        <p className="text-xl mb-8 opacity-90">
                            انضم إلى فريقنا المبدع وكن جزءاً من مستقبل التكنولوجيا
                        </p>
                        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg">
                            انضم إلينا الآن
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-2">
                            <h3 className="text-2xl font-bold mb-4">TailorBook</h3>
                            <p className="text-slate-300 mb-4">
                                منصة متطورة تجمع بين التصميم العصري والأداء المتميز لتقديم تجربة مستخدم استثنائية
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
                            <ul className="space-y-2">
                                <li><a href="/" className="text-slate-300 hover:text-white transition-colors duration-200">الرئيسية</a></li>
                                <li><a href="#" className="text-slate-300 hover:text-white transition-colors duration-200">الخدمات</a></li>
                                <li><a href="/about" className="text-slate-300 hover:text-white transition-colors duration-200">من نحن</a></li>
                                <li><a href="#" className="text-slate-300 hover:text-white transition-colors duration-200">اتصل بنا</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
                            <ul className="space-y-2">
                                <li className="text-slate-300">البريد الإلكتروني</li>
                                <li className="text-slate-300">الهاتف</li>
                                <li className="text-slate-300">العنوان</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-300">
                        <p>&copy; 2024 TailorBook. جميع الحقوق محفوظة.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
