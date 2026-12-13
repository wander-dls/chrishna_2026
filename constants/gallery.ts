
export const GALLERY_CONSTANTS = {
  grid: {
    columns: "grid grid-cols-1 gap-3 ms:gap-4 sm:grid-cols-2 lg:grid-cols-3",
    imageAspectRatio: "aspect-[4/5]",
    imageSizes:
      "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw",
    imageTransition:
      "object-cover transition-transform duration-700 group-hover:scale-105",
  },

  lightbox: {
    overlay: "fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4",
    imageContainer: "relative h-[85vh] w-full max-w-6xl",
    imageClass: "object-contain",
    imageSizes: "(max-width: 768px) 100vw, 1152px",
  },

  navigation: {
    previousLabel: "Previous photo",
    nextLabel: "Next photo",
    closeLabel: "Close photo viewer",
  },
} as const
