'use client';

import React from 'react';
import { useSite } from './SiteContext';

export function MediaModals() {
  const { videoModalSrc, closeVideoModal, imageModal, closeImageModal } = useSite();

  return (
    <>
      {/* Video Lightbox Modal */}
      {videoModalSrc && (
        <div
          id="video-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeVideoModal();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-lg"
        >
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <button
              type="button"
              onClick={closeVideoModal}
              aria-label="Close Video"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-gold-500 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-base" />
            </button>
            <div className="aspect-video w-full bg-black">
              <video
                id="video-modal-player"
                src={videoModalSrc}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              >
                Your browser does not support HTML5 video.
              </video>
            </div>
          </div>
        </div>
      )}

      {/* Image Lightbox Modal */}
      {imageModal && (
        <div
          id="image-modal"
          onClick={closeImageModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-lg"
        >
          <div
            className="relative max-w-5xl max-h-[90vh] bg-transparent rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeImageModal}
              aria-label="Close Preview"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-gold-500 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-base" />
            </button>
            <img
              id="image-modal-img"
              src={imageModal.src}
              alt={imageModal.title}
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain mx-auto border border-white/10"
            />
            <div
              id="image-modal-title"
              className="text-center text-stone-300 text-xs mt-3 font-sans"
            >
              {imageModal.title}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
