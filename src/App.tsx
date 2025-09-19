import { useState, useEffect } from 'react'
import { GeneratedItem } from '@/types'
import { conversationLinkManager } from '@/lib/conversation-links'
import { generateMockGalleryData } from '@/lib/copilot-api'

// Import full-featured components
import BatchImageGeneration from '@/components/BatchImageGeneration'
import StorytellingGeneration from '@/components/StorytellingGeneration'
import PromptOptimization from '@/components/PromptOptimization'
import Gallery from '@/components/Gallery'
import ConversationLinksManager from '@/components/ConversationLinksManager'
import DogHome from '@/components/DogHome'

export default function App() {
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
        onUpdateItem={handleUpdateGalleryItem}
        onBack={handleBackToHome}
      />
    )
  }

  if (currentFeature === 'conversation-links') {
    return (
      <ConversationLinksManager onBack={handleBackToHome} />
    )
  }

  // Home page using Dog UI spec
  if (currentFeature === 'home') {
    return <DogHome onSelect={(f) => setCurrentFeature(f)} />
  }

  // Fallback (should not reach)
  return null
}
