import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Camera, ChevronDown, ImageOff } from 'lucide-react';
import { PhotoMemory } from '../types';
import { soundManager } from '../utils/sound';

interface GalleryPageProps {
  photos: PhotoMemory[];
  onPhotosChange: (photos: PhotoMemory[]) => void;
  onComplete: () => void;
}

const PhotoCard: React.FC<{ photo: PhotoMemory, index: number, isLast: boolean }> = ({ photo, index, isLast }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.6, once: false });
  
  // Robust Image Loading Logic
  const [currentSrc, setCurrentSrc] = useState(photo.url);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setCurrentSrc(photo.url);
    setHasError(false);
    setRetryCount(0);
  }, [photo.url]);

  const handleImageError = () => {
    // Try different extensions if the default fails
    if (retryCount === 0) {
      // Try PNG
      setCurrentSrc(prev => prev.replace(/\.jpg$/i, '.png'));
    } else if (retryCount === 1) {
      // Try JPEG
      setCurrentSrc(prev => prev.replace(/\.png$/i, '.jpeg'));
    } else if (retryCount === 2) {
      // Try uppercase JPG just in case
      setCurrentSrc(prev => prev.replace(/\.jpeg$/i, '.JPG'));
    } else {
      setHasError(true);
    }
    setRetryCount(prev => prev + 1);
  };

  useEffect(() => {
    if (isInView) {
      soundManager.play('shutterSound', false, 0.3);
    }
  }, [isInView]);

  return (
    <div 
      ref={ref}
      className="h-screen w-full flex items-center justify-center p-6 snap-start shrink-0 relative"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
        animate={isInView ? { opacity: 1, scale: 1, rotate: photo.rotation } : { opacity: 0, scale: 0.9, rotate: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-white p-4 pb-16 md:p-6 md:pb-20 rounded shadow-2xl max-w-md w-full transform rotate-2 relative"
      >
        <div className="aspect-[3/4] bg-gray-100 mb-4 overflow-hidden rounded relative flex items-center justify-center">
            {!hasError ? (
              <img 
                  src={currentSrc} 
                  alt={photo.caption} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={handleImageError}
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-gray-50 h-full w-full">
                <ImageOff className="w-12 h-12 mb-2 opacity-50" />
                <p className="text-xs">Image not found</p>
                <p className="text-[10px] mt-1 font-mono">{photo.url}</p>
              </div>
            )}
            
            {/* Grain overlay for vintage feel */}
            <div className="absolute inset-0 bg-black/5 pointer-events-none mix-blend-multiply"></div>
        </div>
        
        <div className="absolute bottom-6 left-0 right-0 text-center px-4">
            <p className="font-script text-2xl md:text-3xl text-gray-800 leading-relaxed">
                {photo.caption}
            </p>
        </div>
      </motion.div>
    </div>
  );
};

export const GalleryPage: React.FC<GalleryPageProps> = ({ photos, onPhotosChange, onComplete }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showGuidance, setShowGuidance] = useState(true);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
        // Create new photos array from uploads
        const newPhotos: PhotoMemory[] = Array.from(files).map((file: any, i) => ({
            id: `user-${Date.now()}-${i}`,
            url: URL.createObjectURL(file),
            caption: photos[i % photos.length].caption, // Cycle through default captions or keep generic
            rotation: (Math.random() * 6) - 3
        }));
        
        // If user uploaded fewer than existing, merge or just replace.
        const updatedPhotos = [...photos];
        newPhotos.forEach((p, i) => {
            if (i < updatedPhotos.length) {
                updatedPhotos[i] = { ...updatedPhotos[i], url: p.url };
            }
        });
        onPhotosChange(updatedPhotos);
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
        
        // Hide guidance immediately after 20px scroll
        if (scrollTop > 20 && showGuidance) {
            setShowGuidance(false);
        }

        // Detect end of scroll to trigger completion
        const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
        if (distanceFromBottom <= 50) {
            // Wait a bit then trigger complete
            setTimeout(() => {
                onComplete();
            }, 1500);
        }
    }
  };

  return (
    <div className="relative h-screen w-full bg-stone-900">
        
      {/* Upload Button Overlay */}
      <button 
        onClick={() => fileInputRef.current?.click()}
        className="absolute top-4 right-4 z-50 bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/30 transition-colors"
        title="Upload your own photos"
      >
        <Camera className="text-white w-6 h-6" />
        <span className="sr-only">Upload Photos</span>
      </button>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        className="hidden" 
        multiple 
        accept="image/*"
      />

      {/* Large, Center-Bottom Scroll Guidance Indicator */}
      <AnimatePresence>
        {showGuidance && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, delay: 1 }} // Fade in after 1 second
                className="fixed bottom-[25%] left-0 right-0 z-50 flex flex-col items-center justify-center pointer-events-none"
            >
                <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="flex flex-col items-center"
                >
                    <p className="text-white font-light mb-4 text-xl md:text-2xl tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] text-center px-4">
                      Swipe up to see our moments
                    </p>
                    <ChevronDown className="w-16 h-16 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" strokeWidth={1.5} />
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Container */}
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-full overflow-y-scroll snap-y snap-mandatory no-scrollbar scroll-smooth"
      >
        <div className="pt-10">
            {photos.map((photo, index) => (
            <PhotoCard 
                key={photo.id} 
                photo={photo} 
                index={index} 
                isLast={index === photos.length - 1} 
            />
            ))}
            
            {/* Spacer at bottom to allow scrolling past last item to trigger event */}
            <div className="h-40 snap-start flex items-center justify-center">
                 <div className="w-1 h-12 bg-gradient-to-b from-white to-transparent opacity-20 rounded-full" />
            </div>
        </div>
      </div>
    </div>
  );
};