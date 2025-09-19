'use client'

import { useState, useEffect } from 'react'
import { GeneratedItem } from '@/types'
import { conversationLinkManager } from '@/lib/conversation-links'
import { generateMockGalleryData } from '@/lib/copilot-api'
import NavigationHeader from '@/components/NavigationHeader'

// Import full-featured components
import BatchImageGeneration from '@/components/BatchImageGeneration'
import StorytellingGeneration from '@/components/StorytellingGeneration'
import PromptOptimization from '@/components/PromptOptimization'
import Gallery from '@/components/Gallery'
import ConversationLinksManager from '@/components/ConversationLinksManager'

export default function Page() {
  const [currentFeature, setCurrentFeature] = useState<'home' | 'reference' | 'storytelling' | 'optimization' | 'gallery' | 'conversation-links'>('home')
  const [galleryItems, setGalleryItems] = useState<GeneratedItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load saved gallery items on mount, or generate mock data if none exist
  useEffect(() => {
    if (typeof window === 'undefined') return
    
    const savedItems = localStorage.getItem('gallery_items')
    if (savedItems) {
      try {
        const parsedItems = JSON.parse(savedItems)
        setGalleryItems(parsedItems)
      } catch (error) {
        console.error('Failed to load gallery items:', error)
        // If parsing fails, generate mock data
        const mockData = generateMockGalleryData()
        setGalleryItems(mockData)
      }
    } else {
      // No saved items, generate mock data for demo
      const mockData = generateMockGalleryData()
      setGalleryItems(mockData)
    }
    setIsLoading(false)
  }, [])

  // Save gallery items whenever they change
  useEffect(() => {
    if (!isLoading && typeof window !== 'undefined') {
      localStorage.setItem('gallery_items', JSON.stringify(galleryItems))
    }
  }, [galleryItems, isLoading])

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

  const handleNavigate = (feature: 'home' | 'reference' | 'storytelling' | 'optimization' | 'gallery' | 'conversation-links') => {
    setCurrentFeature(feature)
  }

  // Route to different features
  if (currentFeature === 'reference') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <NavigationHeader currentFeature={currentFeature} onNavigate={handleNavigate} />
        <BatchImageGeneration 
          onAddToGallery={handleAddToGallery}
          onBack={handleBackToHome}
        />
      </div>
    )
  }

  if (currentFeature === 'storytelling') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <NavigationHeader currentFeature={currentFeature} onNavigate={handleNavigate} />
        <StorytellingGeneration 
          onAddToGallery={handleAddToGallery}
          onBack={handleBackToHome}
        />
      </div>
    )
  }

  if (currentFeature === 'optimization') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <NavigationHeader currentFeature={currentFeature} onNavigate={handleNavigate} />
        <PromptOptimization 
          onAddToGallery={handleAddToGallery}
          onBack={handleBackToHome}
        />
      </div>
    )
  }

  if (currentFeature === 'gallery') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <NavigationHeader currentFeature={currentFeature} onNavigate={handleNavigate} />
        <Gallery 
          items={galleryItems}
          onBack={handleBackToHome}
          onUpdateItem={handleUpdateGalleryItem}
        />
      </div>
    )
  }

  if (currentFeature === 'conversation-links') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <NavigationHeader currentFeature={currentFeature} onNavigate={handleNavigate} />
        <ConversationLinksManager 
          onBack={handleBackToHome}
        />
      </div>
    )
  }

  // Homepage
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Navigation Header */}
      <NavigationHeader currentFeature={currentFeature} onNavigate={handleNavigate} />

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-gray-500 text-base sm:text-lg mb-4 sm:mb-6 font-medium">
              AI-Powered Creative Platform
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 leading-tight">
              <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
                Intelligent Creative
              </span>
              <br />
              <span className="text-gray-800">
                Generation Studio
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-12 sm:mb-16 leading-relaxed max-w-3xl mx-auto px-4">
              Integrated batch image generation, intelligent prompt creation, and prompt optimization.
              <br className="hidden sm:block" />
              Make AI your best creative companion
            </p>
          </div>
        </div>
      </div>

      {/* Main Features Grid */}
      <div className="container mx-auto px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Reference Images Feature */}
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('reference')}
            >
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-orange-200 transition-colors duration-300">
                  <svg className="w-5 sm:w-6 h-5 sm:h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Reference-Based Generation
                </h3>
                <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm">
                  Upload reference images to generate standardized prompts and create multiple variations
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-orange-600 font-medium">
                    <span>Get Started</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <span className="text-gray-400">Image → Prompt</span>
                </div>
              </div>
            </div>

            {/* Storytelling Feature */}
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('storytelling')}
            >
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  <svg className="w-5 sm:w-6 h-5 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Prompt Generation
                </h3>
                <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm">
                  Generate structured story prompts from themes for creative inspiration
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-blue-600 font-medium">
                    <span>Get Started</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <span className="text-gray-400">Topic → Prompt</span>
                </div>
              </div>
            </div>

            {/* Optimization Feature */}
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('optimization')}
            >
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-amber-200 transition-colors duration-300">
                  <svg className="w-5 sm:w-6 h-5 sm:h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Prompt Optimization
                </h3>
                <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm">
                  Optimize existing prompts to improve generation quality and accuracy
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-amber-600 font-medium">
                    <span>Get Started</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <span className="text-gray-400">Prompt → Better</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Additional Management Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-6 lg:mt-8">
            
            {/* Gallery Feature */}
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('gallery')}
            >
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-200 transition-colors duration-300">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Gallery & Review
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Manage generated images with A/B comparison, review status tracking, and export capabilities
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-purple-600 font-medium">
                    <span>View Gallery</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <span className="text-gray-400">{galleryItems.length} Items</span>
                </div>
              </div>
            </div>

            {/* Conversation Links Feature */}
            <div 
              className="group cursor-pointer"
              onClick={() => setCurrentFeature('conversation-links')}
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full">
                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-rose-200 transition-colors duration-300">
                  <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Conversation Links
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Manage Copilot conversation links with export functionality for easy sharing and tracking
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-rose-600 font-medium">
                    <span>Manage Links</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <span className="text-gray-400">Auto-Generated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
