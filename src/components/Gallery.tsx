'use client'

import { useState, useEffect } from 'react'
import { GeneratedItem, GeneratedImage, ReviewStatus, GalleryFilter, ExportData } from '@/types'
import SafeImage from './SafeImage'

interface GalleryProps {
  items: GeneratedItem[]
  onBack: () => void
  onUpdateItem?: (updatedItem: GeneratedItem) => void
}

// Enhanced gallery image interface
interface GalleryImage extends GeneratedImage {
  prompt: string
  standardizedPrompt?: any
  itemType: 'batch' | 'storytelling' | 'optimization' | 'reference-based'
  itemTimestamp: number
  originalPrompt?: string
}

export default function Gallery({ items, onBack, onUpdateItem }: GalleryProps) {
  const [filter, setFilter] = useState<GalleryFilter>({
    type: 'all',
    reviewStatus: 'all',
    aspectRatio: 'all'
  })
  const [selectedImages, setSelectedImages] = useState<GalleryImage[]>([])
  const [compareMode, setCompareMode] = useState(false)
  const [compareImages, setCompareImages] = useState<GalleryImage[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showExportModal, setShowExportModal] = useState(false)
  const [previewImage, setPreviewImage] = useState<GalleryImage | null>(null)

  // Flatten all images from all items for individual display
  const allImages: GalleryImage[] = items.flatMap(item =>
    item.images.map(image => ({
      ...image,
      prompt: item.prompt,
      standardizedPrompt: item.standardizedPrompt,
      itemType: item.type,
      itemTimestamp: item.timestamp,
      originalPrompt: item.originalPrompt
    }))
  )

  // Apply filters
  const filteredImages = allImages.filter(img => {
    if (filter.type !== 'all' && img.itemType !== filter.type) return false
    if (filter.reviewStatus !== 'all' && img.reviewStatus !== filter.reviewStatus) return false
    if (filter.aspectRatio !== 'all' && img.format !== filter.aspectRatio) return false
    return true
  })

  // Keyboard navigation for preview modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!previewImage) return

      switch (event.key) {
        case 'Escape':
          setPreviewImage(null)
          break
        case 'ArrowLeft':
          event.preventDefault()
          const currentIndex = filteredImages.findIndex(img => img.id === previewImage.id)
          const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1
          setPreviewImage(filteredImages[prevIndex])
          break
        case 'ArrowRight':
          event.preventDefault()
          const currentIndexRight = filteredImages.findIndex(img => img.id === previewImage.id)
          const nextIndex = currentIndexRight < filteredImages.length - 1 ? currentIndexRight + 1 : 0
          setPreviewImage(filteredImages[nextIndex])
          break
      }
    }

    if (previewImage) {
      document.addEventListener('keydown', handleKeyDown)
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [previewImage, filteredImages])

  const handleImageSelect = (image: GalleryImage) => {
    if (compareMode) {
      if (compareImages.length >= 4) return // Max 4 images for comparison
      if (compareImages.find(img => img.id === image.id)) {
        setCompareImages(prev => prev.filter(img => img.id !== image.id))
      } else {
        setCompareImages(prev => [...prev, image])
      }
    } else {
      if (selectedImages.find(img => img.id === image.id)) {
        setSelectedImages(prev => prev.filter(img => img.id !== image.id))
      } else {
        setSelectedImages(prev => [...prev, image])
      }
    }
  }

  const handleImageClick = (image: GalleryImage, event: React.MouseEvent) => {
    // If shift or ctrl/cmd is held, do selection instead of preview
    if (event.shiftKey || event.ctrlKey || event.metaKey) {
      handleImageSelect(image)
    } else {
      setPreviewImage(image)
    }
  }

  const updateReviewStatus = (imageId: string, newStatus: ReviewStatus) => {
    const updatedItems = items.map(item => ({
      ...item,
      images: item.images.map(img => 
        img.id === imageId ? { ...img, reviewStatus: newStatus } : img
      )
    }))
    
    // Update local state and notify parent
    if (onUpdateItem) {
      updatedItems.forEach(item => onUpdateItem(item))
    }
  }

  const getStatusColor = (status?: ReviewStatus) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-100 text-yellow-800'
      case 'under-review': return 'bg-blue-100 text-blue-800' 
      case 'approved': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status?: ReviewStatus) => {
    switch (status) {
      case 'waiting': return '⏳'
      case 'under-review': return '👁️'
      case 'approved': return '✅'
      default: return '❓'
    }
  }

  const exportSelectedImages = () => {
    const imagesToExport = selectedImages.length > 0 ? selectedImages : filteredImages
    const exportData: ExportData = {
      images: imagesToExport,
      conversationLinks: imagesToExport.map(img => img.conversationLink),
      prompts: imagesToExport.map(img => img.prompt),
      exportDate: Date.now()
    }
    
    // Create downloadable JSON file
    const dataStr = JSON.stringify(exportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `copilot-gallery-export-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
    
    setShowExportModal(false)
  }

  const resetFilters = () => {
    setFilter({ type: 'all', reviewStatus: 'all', aspectRatio: 'all' })
    setSelectedImages([])
    setCompareImages([])
    setCompareMode(false)
  }

  return (
    <div className="min-h-screen bg-[#FFFBF8]">
      {/* Header Navigation */}
      <div className="bg-white/50 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/70 hover:bg-white shadow-lg hover:shadow-xl border border-white/50 transition-all duration-300"
            >
              <span className="text-gray-700">←</span>
              <span className="text-gray-700 font-medium">Back</span>
            </button>
            
            <div className="text-center flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Gallery & Review Center
              </h1>
              <p className="text-gray-600 text-lg">
                Manage, compare, and export your AI-generated masterpieces
              </p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setCompareMode(!compareMode)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  compareMode 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white/70 text-gray-700 hover:bg-white'
                }`}
              >
                A/B Compare
              </button>
              <button
                onClick={() => setShowExportModal(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
              >
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Type Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Type:</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'reference-based', label: 'Reference' },
                  { key: 'storytelling', label: 'Story' },
                  { key: 'optimization', label: 'Optimized' }
                ].map(type => (
                  <button
                    key={type.key}
                    onClick={() => setFilter(prev => ({ ...prev, type: type.key as any }))}
                    className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                      filter.type === type.key
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Review Status Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                {[
                  { key: 'all', label: 'All', icon: '📋' },
                  { key: 'waiting', label: 'Waiting', icon: '⏳' },
                  { key: 'under-review', label: 'Reviewing', icon: '👁️' },
                  { key: 'approved', label: 'Approved', icon: '✅' }
                ].map(status => (
                  <button
                    key={status.key}
                    onClick={() => setFilter(prev => ({ ...prev, reviewStatus: status.key as any }))}
                    className={`px-3 py-1 rounded text-sm font-medium transition-all flex items-center gap-1 ${
                      filter.reviewStatus === status.key
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <span>{status.icon}</span>
                    {status.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Format Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Format:</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'landscape', label: 'Landscape' },
                  { key: 'square', label: 'Square' },
                  { key: 'portrait', label: 'Portrait' }
                ].map(format => (
                  <button
                    key={format.key}
                    onClick={() => setFilter(prev => ({ ...prev, aspectRatio: format.key as any }))}
                    className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                      filter.aspectRatio === format.key
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    {format.label}
                  </button>
                ))}
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 012 0v1a1 1 0 11-2 0V4zM3 8a1 1 0 012 0v1a1 1 0 11-2 0V8zM3 12a1 1 0 012 0v1a1 1 0 11-2 0v-1zM7 4a1 1 0 012 0v1a1 1 0 11-2 0V4zM7 8a1 1 0 012 0v1a1 1 0 11-2 0V8zM7 12a1 1 0 012 0v1a1 1 0 11-2 0v-1z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 000 2h14a1 1 0 100-2H3zm0 4a1 1 0 000 2h14a1 1 0 100-2H3zm0 4a1 1 0 000 2h14a1 1 0 100-2H3z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            <button
              onClick={resetFilters}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>

          {/* Summary */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-600">
              Showing {filteredImages.length} of {allImages.length} images
              {selectedImages.length > 0 && (
                <span className="ml-2">• {selectedImages.length} selected</span>
              )}
              {compareMode && compareImages.length > 0 && (
                <span className="ml-2">• {compareImages.length} in comparison</span>
              )}
            </div>
            
            {selectedImages.length > 0 && (
              <div className="flex gap-2">
                <button
                  onClick={() => selectedImages.forEach(img => updateReviewStatus(img.id, 'approved'))}
                  className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                >
                  Approve Selected
                </button>
                <button
                  onClick={() => setSelectedImages([])}
                  className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors"
                >
                  Clear Selection
                </button>
              </div>
            )}
          </div>

          {/* Usage Hint */}
          <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              💡 <strong>Tip:</strong> Click any image to preview in full size. Use <kbd className="px-2 py-1 bg-white border border-blue-300 rounded text-xs">Ctrl/Cmd + Click</kbd> to select multiple images for export or batch actions.
            </p>
          </div>
        </div>

        {/* A/B Comparison Mode */}
        {compareMode && compareImages.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">A/B Comparison</h2>
              <button
                onClick={() => setCompareImages([])}
                className="text-gray-500 hover:text-gray-700"
              >
                Clear Comparison
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {compareImages.map((image, index) => (
                <div key={image.id} className="space-y-3">
                  <div className="relative">
                    <SafeImage
                      src={image.url}
                      alt={`Compare ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                      #{index + 1}
                    </div>
                    <div className={`absolute top-2 right-2 text-xs px-2 py-1 rounded ${getStatusColor(image.reviewStatus)}`}>
                      {getStatusIcon(image.reviewStatus)} {image.reviewStatus}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{image.format} • {image.itemType}</p>
                    <p className="text-xs text-gray-600 line-clamp-2">{image.prompt}</p>
                  </div>
                  <div className="flex gap-1">
                    {['waiting', 'under-review', 'approved'].map(status => (
                      <button
                        key={status}
                        onClick={() => updateReviewStatus(image.id, status as ReviewStatus)}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          image.reviewStatus === status
                            ? getStatusColor(status as ReviewStatus)
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {getStatusIcon(status as ReviewStatus)}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Images Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImages.find(img => img.id === image.id) || compareImages.find(img => img.id === image.id)
                    ? 'border-blue-500 ring-2 ring-blue-200'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={(e) => handleImageClick(image, e)}
              >
                <SafeImage
                  src={image.url}
                  alt={`Gallery ${image.id}`}
                  className="w-full h-48 object-cover"
                />
                
                {/* Status Badge */}
                <div className={`absolute top-2 left-2 text-xs px-2 py-1 rounded ${getStatusColor(image.reviewStatus)}`}>
                  {getStatusIcon(image.reviewStatus)} {image.reviewStatus}
                </div>
                
                {/* Type Badge */}
                <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                  {image.itemType}
                </div>
                
                {/* Selection Indicator */}
                {(selectedImages.find(img => img.id === image.id) || compareImages.find(img => img.id === image.id)) && (
                  <div className="absolute inset-0 bg-blue-600 bg-opacity-20">
                    <div className="absolute bottom-2 right-2">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Hover Details */}
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-medium">{image.format}</p>
                  <p className="truncate">{image.prompt}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-4">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className={`bg-white rounded-lg shadow-sm p-4 border-2 transition-all cursor-pointer ${
                  selectedImages.find(img => img.id === image.id) || compareImages.find(img => img.id === image.id)
                    ? 'border-blue-500 ring-2 ring-blue-200'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={(e) => handleImageClick(image, e)}
              >
                <div className="flex items-center gap-4">
                  <SafeImage
                    src={image.url}
                    alt={`Gallery ${image.id}`}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-1 rounded ${getStatusColor(image.reviewStatus)}`}>
                        {getStatusIcon(image.reviewStatus)} {image.reviewStatus}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                        {image.itemType}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                        {image.format}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mb-1">{image.prompt}</p>
                    {image.originalPrompt && (
                      <p className="text-xs text-gray-500">Original: {image.originalPrompt}</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    {['waiting', 'under-review', 'approved'].map(status => (
                      <button
                        key={status}
                        onClick={(e) => {
                          e.stopPropagation()
                          updateReviewStatus(image.id, status as ReviewStatus)
                        }}
                        className={`px-3 py-1 text-xs rounded transition-colors ${
                          image.reviewStatus === status
                            ? getStatusColor(status as ReviewStatus)
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {getStatusIcon(status as ReviewStatus)} {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🎨</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No images found</h3>
            <p className="text-gray-600">Try adjusting your filters or generate some new images!</p>
          </div>
        )}
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Export Gallery Data</h3>
            <p className="text-gray-600 mb-6">
              Export {selectedImages.length > 0 ? selectedImages.length + ' selected' : 'all ' + filteredImages.length} images with prompts and conversation links.
            </p>
            <div className="flex gap-3">
              <button
                onClick={exportSelectedImages}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
              >
                Export JSON
              </button>
              <button
                onClick={() => setShowExportModal(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="max-w-7xl max-h-full w-full h-full relative">
            {/* Close Button */}
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Navigation buttons */}
            <button
              onClick={() => {
                const currentIndex = filteredImages.findIndex(img => img.id === previewImage.id)
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1
                setPreviewImage(filteredImages[prevIndex])
              }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => {
                const currentIndex = filteredImages.findIndex(img => img.id === previewImage.id)
                const nextIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0
                setPreviewImage(filteredImages[nextIndex])
              }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Main Image Container */}
            <div className="flex items-center justify-center h-full">
              <div className="max-w-full max-h-full flex flex-col lg:flex-row gap-6">
                {/* Image */}
                <div className="flex-1 flex items-center justify-center">
                  <SafeImage
                    src={previewImage.url}
                    alt={`Preview ${previewImage.id}`}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  />
                </div>

                {/* Image Details Panel */}
                <div className="lg:w-96 bg-white bg-opacity-95 rounded-lg p-6 overflow-y-auto max-h-full">
                  <div className="space-y-4">
                    {/* Status and Type */}
                    <div className="flex gap-2 flex-wrap">
                      <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(previewImage.reviewStatus)}`}>
                        {getStatusIcon(previewImage.reviewStatus)} {previewImage.reviewStatus}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
                        {previewImage.itemType}
                      </span>
                      <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                        {previewImage.format}
                      </span>
                    </div>

                    {/* Prompt */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Prompt</h3>
                      <p className="text-sm text-gray-700 leading-relaxed">{previewImage.prompt}</p>
                    </div>

                    {/* Original Prompt (if different) */}
                    {previewImage.originalPrompt && previewImage.originalPrompt !== previewImage.prompt && (
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-2">Original Prompt</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{previewImage.originalPrompt}</p>
                      </div>
                    )}

                    {/* Image Info */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Details</h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p><span className="font-medium">Generated:</span> {new Date(previewImage.generatedAt).toLocaleString()}</p>
                        <p><span className="font-medium">ID:</span> {previewImage.id}</p>
                        <p><span className="font-medium">Format:</span> {previewImage.format}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-gray-900">Actions</h3>
                      
                      {/* Review Status */}
                      <div>
                        <p className="text-xs text-gray-600 mb-2">Review Status</p>
                        <div className="flex gap-1">
                          {['waiting', 'under-review', 'approved'].map(status => (
                            <button
                              key={status}
                              onClick={() => updateReviewStatus(previewImage.id, status as ReviewStatus)}
                              className={`text-xs px-2 py-1 rounded transition-colors ${
                                previewImage.reviewStatus === status
                                  ? getStatusColor(status as ReviewStatus)
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              {getStatusIcon(status as ReviewStatus)} {status}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Selection */}
                      <button
                        onClick={() => handleImageSelect(previewImage)}
                        className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                          selectedImages.find(img => img.id === previewImage.id)
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {selectedImages.find(img => img.id === previewImage.id) ? 'Remove from Selection' : 'Add to Selection'}
                      </button>

                      {/* Download */}
                      <a
                        href={previewImage.url}
                        download={`copilot-image-${previewImage.id}.jpg`}
                        className="block w-full bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium text-center hover:bg-green-700 transition-colors"
                      >
                        Download Image
                      </a>

                      {/* Conversation Link */}
                      <a
                        href={previewImage.conversationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full bg-gray-800 text-white py-2 px-4 rounded-lg text-sm font-medium text-center hover:bg-gray-900 transition-colors"
                      >
                        View Conversation
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Click outside to close */}
            <div 
              className="absolute inset-0 -z-10"
              onClick={() => setPreviewImage(null)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
