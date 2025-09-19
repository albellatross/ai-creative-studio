'use client'

import { useState } from 'react'
import NavigationHeader from '@/components/NavigationHeader'

export default function Page() {
  const [currentFeature, setCurrentFeature] = useState<'home' | 'reference' | 'storytelling' | 'optimization' | 'gallery' | 'conversation-links'>('home')

  return (
    <div className="min-h-screen bg-gray-100">
      <NavigationHeader 
        currentFeature={currentFeature} 
        onNavigate={setCurrentFeature} 
      />
      <div className="flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            小狗AI画廊
          </h1>
          <p className="text-gray-600">
            Testing NavigationHeader component
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Current feature: {currentFeature}
          </p>
        </div>
      </div>
    </div>
  )
}
