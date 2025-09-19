'use client'

import { useState, useEffect } from 'react'
import { GeneratedItem } from '@/types'
import { conversationLinkManager } from '@/lib/conversation-links'

// Import full-featured components
import BatchImageGeneration from '@/components/BatchImageGeneration'
import StorytellingGeneration from '@/components/StorytellingGeneration'
import PromptOptimization from '@/components/PromptOptimization'
import Gallery from '@/components/Gallery'
import ConversationLinksManager from '@/components/ConversationLinksManager'

export default function Page() {
  const [currentFeature, setCurrentFeature] = useState<'home' | 'reference' | 'storytelling' | 'optimization' | 'gallery' | 'conversation-links'>('home')
  const [galleryItems, setGalleryItems] = useState<GeneratedItem[]>([])

  // Load saved gallery items on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('gallery_items')
    if (savedItems) {
      try {
        setGalleryItems(JSON.parse(savedItems))
      } catch (error) {
        console.error('Failed to load gallery items:', error)
      }
    }
  }, [])

  // Save gallery items whenever they change
  useEffect(() => {
    localStorage.setItem('gallery_items', JSON.stringify(galleryItems))
  }, [galleryItems])

  const handleAddToGallery = (items: GeneratedItem[]) => {
    setGalleryItems(prev => {
      const newItems = [...prev, ...items]
      
      // Generate conversation links for new items
      items.forEach(item => {
        const imageIds = item.images.map(img => img.id)
        conversationLinkManager.generateConversationLink(
          item.prompt,
          imageIds,
          item.type === 'reference-based' ? 'reference' : 
          item.type === 'storytelling' ? 'storytelling' : 
          'optimization'
        )
      })
      
      return newItems
    })
  }

  const handleUpdateGalleryItem = (updatedItem: GeneratedItem) => {
    setGalleryItems(prev => 
      prev.map(item => 
        item.id === updatedItem.id ? updatedItem : item
      )
    )
  }

  const handleBackToHome = () => {
    setCurrentFeature('home')
  }

  // Route to different features
  if (currentFeature === 'reference') {
    return (
      <BatchImageGeneration 
        onAddToGallery={handleAddToGallery}
        onBack={handleBackToHome}
      />
    )
  }

  if (currentFeature === 'storytelling') {
    return (
      <StorytellingGeneration 
        onAddToGallery={handleAddToGallery}
        onBack={handleBackToHome}
      />
    )
  }

  if (currentFeature === 'optimization') {
    return (
      <PromptOptimization 
        onAddToGallery={handleAddToGallery}
        onBack={handleBackToHome}
      />
    )
  }

  if (currentFeature === 'gallery') {
    return (
      <Gallery 
        items={galleryItems}
        onBack={handleBackToHome}
        onUpdateItem={handleUpdateGalleryItem}
      />
    )
  }

  if (currentFeature === 'conversation-links') {
    return (
      <ConversationLinksManager 
        onBack={handleBackToHome}
      />
    )
  }

  // Homepage
  return (
    <div className="min-h-screen" style={{backgroundColor: '#FFFBF8'}}>
      {/* Navigation Header */}
      <div className="relative z-20">
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div 
              className="flex items-center space-x-3 cursor-pointer" 
              onClick={() => setCurrentFeature('home')}
            >
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors duration-300">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-semibold text-gray-800 hover:text-gray-600 transition-colors duration-300">
                Creative Studio
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => setCurrentFeature('reference')}
                className="text-gray-600 hover:font-bold hover:text-[#F96C00] transition-all duration-300 cursor-pointer"
              >
                Reference Images
              </button>
              <button 
                onClick={() => setCurrentFeature('storytelling')}
                className="text-gray-600 hover:font-bold hover:text-[#67ABF1] transition-all duration-300 cursor-pointer"
              >
                Storytelling
              </button>
              <button 
                onClick={() => setCurrentFeature('optimization')}
                className="text-gray-600 hover:font-bold hover:text-[#00B360] transition-all duration-300 cursor-pointer"
              >
                Optimization
              </button>
              <button
                onClick={() => setCurrentFeature('gallery')}
                className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-medium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                My Gallery
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-6 pb-16 pt-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              AI-Powered Creative{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Studio
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
              Transform your creative process with standardized prompts, 
              batch generation, and intelligent optimization
            </p>
          </div>
        </div>
      </div>

      {/* Main Features Grid */}
      <div className="container mx-auto px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Reference Images Feature */}
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('reference')}
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                  Reference Images
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Upload images to analyze composition, lighting, and style. Generate standardized prompts with automatic variations.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                    Image analysis & prompt generation
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                    3 automatic variations
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                    Standardized format
                  </div>
                </div>
              </div>
            </div>

            {/* Storytelling Feature */}
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('storytelling')}
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                  Storytelling Prompts
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Generate batch storytelling prompts with topic themes. Create 5 or 10 unique narrative prompts with custom conditions.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    Batch prompt generation (5/10)
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    Topic-based themes
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    Optional conditions
                  </div>
                </div>
              </div>
            </div>

            {/* Optimization Feature */}
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('optimization')}
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                  Prompt Optimization
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Convert existing prompts to standardized format. Upload multiple prompts and get optimized variations.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    Multi-prompt optimization
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    Format standardization
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    3 variations per prompt
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gallery & Links Management */}
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('gallery')}
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  Gallery & Review
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Manage your generated images with A/B comparison, review status tracking, and export capabilities.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                    {galleryItems.length} Items
                  </span>
                  <span>A/B Compare • Review Status • Export</span>
                </div>
              </div>
            </div>

            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('conversation-links')}
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-pink-600 transition-colors">
                  Conversation Links
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Manage Copilot conversation links with export functionality for easy sharing and tracking.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded text-xs">
                    Auto-Generated
                  </span>
                  <span>Export • Share • Track</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 bg-white/50">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              AI Creative Studio - Comprehensive Copilot Image Generation Workflow
            </p>
            <p className="text-sm">
              Standardized prompts • Batch generation • Gallery management • Conversation tracking
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
