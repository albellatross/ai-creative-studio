'use client'

import { useState } from 'react'
import { GeneratedItem, GeneratedImage } from '@/types'

interface GalleryProps {
  items: GeneratedItem[]
  onBack: () => void
}

// Flatten all images from all items for individual display
interface GalleryImage extends GeneratedImage {
  prompt: string
  itemType: 'batch' | 'storytelling' | 'optimization'
  itemTimestamp: number
}

export default function Gallery({ items, onBack }: GalleryProps) {
  const [selectedType, setSelectedType] = useState<'all' | 'batch' | 'storytelling' | 'optimization'>('all')
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  // Flatten all images from all items
  const allImages: GalleryImage[] = items.flatMap(item =>
    item.images.map(image => ({
      ...image,
      prompt: item.prompt,
      itemType: item.type,
      itemTimestamp: new Date(item.timestamp).getTime()
    }))
  )

  // Filter images based on selected type
  const filteredImages = selectedType === 'all' 
    ? allImages 
    : allImages.filter(img => img.itemType === selectedType)

  const getTypeName = (type: string) => {
    switch (type) {
      case 'batch': return 'Batch Generate'
      case 'storytelling': return 'Story Creation'
      case 'optimization': return 'Prompt Optimization'
      default: return type
    }
  }

  return (
    <div className="min-h-screen" style={{backgroundColor: '#FFFBF8'}}>
      {/* Header Navigation */}
      <div className="bg-white/50 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/70 hover:bg-white shadow-lg hover:shadow-xl border border-white/50 transition-all duration-300"
            >
              <span className="text-gray-700">←</span>
              <span className="text-gray-700 font-medium">Back</span>
            </button>
            
            <div className="text-center flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
                A place to display your
              </h1>
              <h1 className="text-4xl md:text-5xl font-bold" style={{color: '#8A4B01'}}>
                masterpiece.
              </h1>
              <p className="text-gray-600 mt-4 text-lg">
                Artists can display their masterpieces, and viewers can discover and enjoy works that resonate with them.
              </p>
            </div>
            
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Filter Section */}
        <div className="text-center mb-12">
          <div className="inline-flex bg-white/70 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/50">
            {[
              { key: 'all', label: 'All Works' },
              { key: 'batch', label: 'Batch Generation' },
              { key: 'storytelling', label: 'Storytelling' },
              { key: 'optimization', label: 'Optimization' }
            ].map(filter => (
              <button
                key={filter.key}
                onClick={() => setSelectedType(filter.key as any)}
                className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  selectedType === filter.key
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <p className="text-gray-500 mt-4">{filteredImages.length} masterpieces</p>
        </div>

        {/* Gallery Content */}
        {filteredImages.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">No masterpieces yet</h3>
            <p className="text-gray-600 text-lg max-w-md mx-auto">
              {selectedType === 'all' 
                ? 'Start creating to see your work displayed here. Each generation will become part of your personal gallery.' 
                : `No images found for ${getTypeName(selectedType)}`}
            </p>
            <div className="mt-8">
              <button 
                onClick={onBack}
                className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-2xl font-medium transition-all duration-300"
              >
                Start Creating
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Featured display with overlapping cards */}
            {filteredImages.length > 0 && (
              <div className="relative mb-12">
                <div className="flex justify-center items-center min-h-[400px]">
                  <div className="relative w-full max-w-5xl">
                    {filteredImages.slice(0, Math.min(6, filteredImages.length)).map((image, index) => (
                      <div
                        key={`featured-${image.id}`}
                        className="absolute bg-white/70 rounded-2xl shadow-xl border border-white/50 cursor-pointer hover:scale-105 transition-transform duration-300"
                        style={{
                          width: '280px',
                          height: '200px',
                          left: '50%',
                          top: '50%',
                          transform: `translate(-50%, -50%) rotate(${(index - 2.5) * 8}deg) translateX(${(index - 2.5) * 60}px) translateY(${Math.abs(index - 2.5) * 20}px)`,
                          zIndex: 10 - Math.abs(index - 2.5),
                          opacity: 0.8
                        }}
                        onClick={() => setSelectedImage(image)}
                      >
                        <img
                          src={image.url}
                          alt={image.prompt}
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredImages.map((image) => (
                <div
                  key={`${image.id}-${image.itemTimestamp}`}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="bg-white/70 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-white/50 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-2">
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={image.url}
                        alt={image.prompt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          image.itemType === 'batch' ? 'bg-blue-100 text-blue-700' :
                          image.itemType === 'storytelling' ? 'bg-green-100 text-green-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {getTypeName(image.itemType)}
                        </span>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          {image.format}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed mb-4">
                        {image.prompt}
                      </p>
                      
                      <div className="border-t border-gray-200/50 pt-4">
                        <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-xl text-sm font-medium transition-colors duration-200 group-hover:bg-blue-50 group-hover:text-blue-700">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal for enlarged view */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="relative max-w-4xl max-h-full w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="bg-white rounded-2xl overflow-hidden max-h-full flex flex-col">
              <div className="flex-1 overflow-hidden">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.prompt}
                  className="w-full h-full object-contain"
                />
              </div>
              
              <div className="p-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedImage.itemType === 'batch' ? 'bg-blue-100 text-blue-700' :
                    selectedImage.itemType === 'storytelling' ? 'bg-green-100 text-green-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {getTypeName(selectedImage.itemType)}
                  </span>
                  <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {selectedImage.format}
                  </span>
                </div>
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Prompt:</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedImage.prompt}
                  </p>
                </div>
                
                <div className="flex gap-3">
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-xl font-medium transition-colors duration-200">
                    Download
                  </button>
                  {selectedImage.conversationLink && (
                    <button 
                      onClick={() => window.open(selectedImage.conversationLink, '_blank')}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-xl font-medium transition-colors duration-200"
                    >
                      View Conversation
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
