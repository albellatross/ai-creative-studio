'use client'

import { useState, useEffect } from 'react'
import { GeneratedImage, ReviewStatus } from '@/types'
import SafeImage from './SafeImage'

interface ImagePreviewProps {
  image: GeneratedImage | null
  images: GeneratedImage[]
  onClose: () => void
  onNavigate?: (image: GeneratedImage) => void
  prompt?: string
  originalPrompt?: string
  showSelection?: boolean
  selectedImages?: GeneratedImage[]
  onToggleSelection?: (image: GeneratedImage) => void
  onUpdateReviewStatus?: (imageId: string, status: ReviewStatus) => void
  showReviewActions?: boolean
}

export default function ImagePreview({
  image,
  images,
  onClose,
  onNavigate,
  prompt,
  originalPrompt,
  showSelection = false,
  selectedImages = [],
  onToggleSelection,
  onUpdateReviewStatus,
  showReviewActions = true
}: ImagePreviewProps) {
  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!image) return

      switch (event.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowLeft':
          event.preventDefault()
          const currentIndex = images.findIndex(img => img.id === image.id)
          const prevIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1
          if (onNavigate && images[prevIndex]) {
            onNavigate(images[prevIndex])
          }
          break
        case 'ArrowRight':
          event.preventDefault()
          const currentIndexRight = images.findIndex(img => img.id === image.id)
          const nextIndex = currentIndexRight < images.length - 1 ? currentIndexRight + 1 : 0
          if (onNavigate && images[nextIndex]) {
            onNavigate(images[nextIndex])
          }
          break
      }
    }

    if (image) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [image, images, onClose, onNavigate])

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

  const isSelected = showSelection && selectedImages.some(img => img.id === image?.id)

  if (!image) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="max-w-7xl max-h-full w-full h-full relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Navigation buttons - only show if there are multiple images */}
        {images.length > 1 && onNavigate && (
          <>
            <button
              onClick={() => {
                const currentIndex = images.findIndex(img => img.id === image.id)
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1
                onNavigate(images[prevIndex])
              }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => {
                const currentIndex = images.findIndex(img => img.id === image.id)
                const nextIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0
                onNavigate(images[nextIndex])
              }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Main Image Container */}
        <div className="flex items-center justify-center h-full">
          <div className="max-w-full max-h-full flex flex-col lg:flex-row gap-6">
            {/* Image */}
            <div className="flex-1 flex items-center justify-center">
              <SafeImage
                src={image.url}
                alt={`Preview ${image.id}`}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Image Details Panel */}
            <div className="lg:w-96 bg-white bg-opacity-95 rounded-lg p-6 overflow-y-auto max-h-full">
              <div className="space-y-4">
                {/* Status and Type */}
                <div className="flex gap-2 flex-wrap">
                  <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(image.reviewStatus)}`}>
                    {getStatusIcon(image.reviewStatus)} {image.reviewStatus}
                  </span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    {image.format}
                  </span>
                </div>

                {/* Prompt */}
                {prompt && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Prompt</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">{prompt}</p>
                  </div>
                )}

                {/* Original Prompt (if different) */}
                {originalPrompt && originalPrompt !== prompt && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Original Prompt</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{originalPrompt}</p>
                  </div>
                )}

                {/* Image Info */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Details</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><span className="font-medium">Generated:</span> {new Date(image.generatedAt).toLocaleString()}</p>
                    <p><span className="font-medium">ID:</span> {image.id}</p>
                    <p><span className="font-medium">Format:</span> {image.format}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-gray-900">Actions</h3>
                  
                  {/* Review Status */}
                  {showReviewActions && onUpdateReviewStatus && (
                    <div>
                      <p className="text-xs text-gray-600 mb-2">Review Status</p>
                      <div className="flex gap-1">
                        {['waiting', 'under-review', 'approved'].map(status => (
                          <button
                            key={status}
                            onClick={() => onUpdateReviewStatus(image.id, status as ReviewStatus)}
                            className={`text-xs px-2 py-1 rounded transition-colors ${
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
                  )}

                  {/* Selection */}
                  {showSelection && onToggleSelection && (
                    <button
                      onClick={() => onToggleSelection(image)}
                      className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        isSelected
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {isSelected ? 'Remove from Selection' : 'Add to Selection'}
                    </button>
                  )}

                  {/* Download */}
                  <a
                    href={image.url}
                    download={`copilot-image-${image.id}.jpg`}
                    className="block w-full bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium text-center hover:bg-green-700 transition-colors"
                  >
                    Download Image
                  </a>

                  {/* Conversation Link */}
                  <a
                    href={image.conversationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gray-800 text-white py-2 px-4 rounded-lg text-sm font-medium text-center hover:bg-gray-900 transition-colors"
                  >
                    View Conversation
                  </a>
                </div>

                {/* Navigation hint */}
                {images.length > 1 && (
                  <div className="text-xs text-gray-500 text-center pt-2 border-t">
                    Use ← → keys or buttons to navigate • ESC to close
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Click outside to close */}
        <div 
          className="absolute inset-0 -z-10"
          onClick={onClose}
        />
      </div>
    </div>
  )
}
