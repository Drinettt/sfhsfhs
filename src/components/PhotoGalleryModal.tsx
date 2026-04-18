import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';

interface Photo {
  id: string;
  url: string;
  createdAt: string;
}

interface PhotoGalleryModalProps {
  countryName: string;
  photos: Photo[];
  onClose: () => void;
  onDeletePhoto: (photoId: string) => Promise<void>;
}

export default function PhotoGalleryModal({
  countryName,
  photos,
  onClose,
  onDeletePhoto,
}: PhotoGalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhoto = photos[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handleDelete = async () => {
    if (!currentPhoto || isDeleting) return;
    setIsDeleting(true);
    try {
      await onDeletePhoto(currentPhoto.id);
      if (photos.length === 1) {
        onClose();
      } else if (currentIndex >= photos.length - 1) {
        setCurrentIndex(Math.max(0, currentIndex - 1));
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#0a1428] border border-white/10 rounded-2xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="text-white font-light text-lg tracking-wide">
            {countryName} - Nuotraukos ({photos.length})
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={20} className="text-white/60" />
          </button>
        </div>

        <div className="bg-black/40 aspect-video flex items-center justify-center relative overflow-hidden">
          {currentPhoto && (
            <>
              <img
                src={currentPhoto.url}
                alt={`Photo ${currentIndex + 1}`}
                className="w-full h-full object-contain"
              />

              {photos.length > 1 && (
                <>
                  <button
                    onClick={handlePrevious}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
                  >
                    <ChevronLeft size={24} className="text-white" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
                  >
                    <ChevronRight size={24} className="text-white" />
                  </button>
                </>
              )}
            </>
          )}
        </div>

        <div className="p-4 flex items-center justify-between">
          <div className="text-white/60 text-sm">
            {currentIndex + 1} iš {photos.length}
          </div>

          {currentPhoto && (
            <div className="text-white/40 text-xs">
              {new Date(currentPhoto.createdAt).toLocaleDateString('lt-LT')}
            </div>
          )}

          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors disabled:opacity-50"
          >
            <Trash2 size={18} className="text-red-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
