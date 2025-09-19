'use client';

import { useEffect } from 'react';

interface ImageModalProps {
    isOpen: boolean;
    onClose: () => void;
    image: string;
    imageUrl?: string;
    title: string;
    description: string;
    details: string;
    price: string;
}

export default function ImageModal({
    isOpen,
    onClose,
    image,
    title,
    description,
    details,
    price
}: ImageModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full mx-2 sm:mx-4 max-h-[95vh] sm:max-h-[90vh] overflow-hidden">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm rounded-full p-2 hover:bg-white dark:hover:bg-slate-600 transition-colors duration-200"
                >
                    <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="flex flex-col lg:flex-row">
                    {/* Image Section */}
                    <div className="lg:w-1/2 bg-gray-100 dark:bg-slate-700 flex items-center justify-center p-4 sm:p-8">
                        <div className="relative w-full h-full max-h-64 sm:max-h-96 lg:max-h-full">
                            <img
                             src={imageUrl || `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="#f3f4f6"/><text x="200" y="200" text-anchor="middle" dy=".3em" font-size="60">${image}</text></svg>`)}`}
                                alt={title}
                                className="w-full h-full object-contain rounded-lg shadow-lg"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                    const fallback = target.nextElementSibling as HTMLElement;
                                    if (fallback) fallback.classList.remove('hidden');
                                }}
                            />
                            <div className="hidden w-full h-full flex items-center justify-center text-8xl lg:text-9xl">
                                {image}
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:w-1/2 p-4 sm:p-8 overflow-y-auto">
                        <div className="space-y-4 sm:space-y-6">
                            {/* Title */}
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                    {title}
                                </h2>
                                <div className="w-20 h-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full"></div>
                            </div>

                            {/* Description */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    الوصف
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {description}
                                </p>
                            </div>

                            {/* Details */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    التفاصيل
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {details}
                                </p>
                            </div>

                            {/* Price */}
                            <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700">
                                <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-200 mb-2">
                                    السعر
                                </h3>
                                <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                                    {price}
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                                <button className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 px-4 sm:px-6 rounded-lg font-semibold hover:from-amber-700 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
                                    اطلب الآن
                                </button>
                                <button className="flex-1 border-2 border-amber-300 dark:border-amber-600 text-amber-700 dark:text-amber-300 py-3 px-4 sm:px-6 rounded-lg font-semibold hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-all duration-200">
                                    استشارة مجانية
                                </button>
                            </div>

                            {/* Contact Info */}
                            <div className="bg-gray-50 dark:bg-slate-700/50 p-4 rounded-lg">
                                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    تواصل معنا
                                </h3>
                                <div className="space-y-2">
                                    <p className="text-gray-600 dark:text-gray-400">
                                        📞 <a href="tel:07769592080" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors duration-200">07769592080</a>
                                    </p>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        📍 كوثل، حي الأندلس، قرب مودا مول
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
