'use client'

import { useState } from 'react'
import NavigationHeader from '@/components/NavigationHeader'
import Gallery from '@/components/Gallery'
import { GeneratedItem } from '@/types'

export default function Page() {
  const [currentFeature, setCurrentFeature] = useState<'home' | 'reference' | 'storytelling' | 'optimization' | 'gallery' | 'conversation-links'>('home')
  const [items, setItems] = useState<GeneratedItem[]>([])

  const handleUpdateItem = (updatedItem: GeneratedItem) => {
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === updatedItem.id ? updatedItem : item
      )
    )
  }

  const renderCurrentFeature = () => {
    switch (currentFeature) {
      case 'gallery':
        return (
          <Gallery 
            items={items}
            onBack={() => setCurrentFeature('home')}
            onUpdateItem={handleUpdateItem}
          />
        )
      case 'home':
      default:
        return (
          <div className="flex items-center justify-center pt-20">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                小狗AI画廊
              </h1>
              <p className="text-gray-600">
                Testing with NavigationHeader and Gallery components
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Current feature: {currentFeature}
              </p>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <NavigationHeader 
        currentFeature={currentFeature} 
        onNavigate={setCurrentFeature} 
      />
      {renderCurrentFeature()}
    </div>
  )
}
