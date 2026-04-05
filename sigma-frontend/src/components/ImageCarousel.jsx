import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, XCircle, Maximize2 } from 'lucide-react';

const ImageCarousel = ({ paths }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false);

    if (!paths || paths.length === 0) return null;

    // Backward compatibility: If it's a single string, convert to array
    const images = Array.isArray(paths) ? paths : [paths];

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className="image-carousel-container relative">
            {/* Main Image */}
            <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50 h-64 flex items-center justify-center group">
                <img 
                    src={`http://localhost:8000/storage/${images[currentIndex]}`} 
                    alt={`Report ${currentIndex + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                    onClick={() => setIsExpanded(true)}
                />

                {/* Expand Overlay Button */}
                <div 
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center cursor-pointer"
                    onClick={() => setIsExpanded(true)}
                >
                    <div className="bg-black/50 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 size={24} />
                    </div>
                </div>

                {images.length > 1 && (
                    <>
                        <button 
                            type="button"
                            onClick={(e) => { e.stopPropagation(); prevImage(); }}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-1.5 transition-colors"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button 
                            type="button"
                            onClick={(e) => { e.stopPropagation(); nextImage(); }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-1.5 transition-colors"
                        >
                            <ChevronRight size={20} />
                        </button>
                        
                        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md font-medium">
                            {currentIndex + 1} / {images.length}
                        </div>
                    </>
                )}
            </div>

            {/* Thumbnails row */}
            {images.length > 1 && (
                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                        <div 
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`w-16 h-16 rounded-md overflow-hidden cursor-pointer flex-shrink-0 border-2 transition-all ${
                                idx === currentIndex ? 'border-red-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                        >
                            <img src={`http://localhost:8000/storage/${img}`} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
            )}

            {/* Fullscreen Expanded View */}
            {isExpanded && (
                <div className="fixed inset-0 z-[10000] bg-black/95 flex flex-col items-center justify-center backdrop-blur-md" onClick={() => setIsExpanded(false)}>
                    <button 
                        className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
                        onClick={() => setIsExpanded(false)}
                    >
                        <XCircle size={36} />
                    </button>
                    
                    <div className="relative w-full max-w-5xl px-12 flex items-center justify-center">
                        {images.length > 1 && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                                className="absolute left-4 lg:left-0 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
                            >
                                <ChevronLeft size={36} />
                            </button>
                        )}
                        
                        <img 
                            src={`http://localhost:8000/storage/${images[currentIndex]}`} 
                            alt="Expanded" 
                            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()} 
                        />
                        
                        {images.length > 1 && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                                className="absolute right-4 lg:right-0 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
                            >
                                <ChevronRight size={36} />
                            </button>
                        )}
                    </div>
                    
                    {images.length > 1 && (
                        <div className="text-white mt-6 text-lg font-medium tracking-wide">
                            {currentIndex + 1} dari {images.length}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ImageCarousel;
