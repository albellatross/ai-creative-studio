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
              <button
                onClick={onBack}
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

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Generate Story Prompts</h3>
            <div className="space-y-4">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter story theme, e.g.: fantasy adventure, mystery detective..."
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={generatePrompts}
                disabled={!topic.trim()}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
              >
                Generate Story Prompts
              </button>
            </div>
          </div>

          {results.length > 0 && (
            <div className="space-y-4">
              {results.map((prompt, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow">
                  <h4 className="font-medium mb-2">Story Prompt {index + 1}:</h4>
                  <p className="text-gray-700">{prompt}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SimplePromptOptimization({ onBack }: { onBack: () => void }) {
  const [input, setInput] = useState('')
  const [results, setResults] = useState<string[]>([])
  
  const optimizePrompt = () => {
    if (!input.trim()) return
    
    const optimizedPrompts = [
      `Create a landscape ${input} with centered composition, dramatic lighting, shallow depth of field, fantasy art style`,
      `Create a square ${input} with dynamic framing, mystical glow, deep focus, cinematic realism`,
      `Create a portrait ${input} with artistic composition, soft lighting, bokeh background, digital painting style`,
    ]
    setResults(optimizedPrompts)
  }
  
  return (
    <div className="min-h-screen bg-[#FFFBF8]">
      {/* Top navigation menu - 优化后的头部设计 */}
      <div className="relative z-20">
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={onBack}>
              {/* 黑色背景AI图标 */}
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors duration-300">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-semibold text-gray-800 hover:text-gray-600 transition-colors duration-300">Creative Studio</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={onBack}
                className="text-gray-600 hover:font-bold hover:text-[#F96C00] transition-all duration-300 cursor-pointer"
              >
                Reference Images
              </button>
              <button 
                onClick={onBack}
                className="text-gray-600 hover:font-bold hover:text-[#67ABF1] transition-all duration-300 cursor-pointer"
              >
                Prompt
              </button>
              <button className="text-gray-600 hover:font-bold hover:text-[#00B360] transition-all duration-300 cursor-pointer font-bold text-[#00B360]">
                Optimization
              </button>
              <button
                onClick={onBack}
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

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Optimize Prompts</h3>
            <div className="space-y-4">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter prompt to optimize..."
                rows={3}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
              />
              <button
                onClick={optimizePrompt}
                disabled={!input.trim()}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
              >
                Optimize Prompt
              </button>
            </div>
          </div>

          {results.length > 0 && (
            <div className="space-y-4">
              {results.map((prompt, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow">
                  <h4 className="font-medium mb-2">Optimized Version {index + 1}:</h4>
                  <p className="text-gray-700">{prompt}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SimpleBatchImageGeneration({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-[#FFFBF8]">
      {/* Top navigation menu - 批量图像生成页 */}
      <div className="relative z-20">
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={onBack}>
              {/* 黑色背景AI图标 */}
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors duration-300">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-semibold text-gray-800 hover:text-gray-600 transition-colors duration-300">Creative Studio</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button className="text-gray-600 hover:font-bold hover:text-[#F96C00] transition-all duration-300 cursor-pointer font-bold text-[#F96C00]">
                Reference Images
              </button>
              <button 
                onClick={onBack}
                className="text-gray-600 hover:font-bold hover:text-[#67ABF1] transition-all duration-300 cursor-pointer"
              >
                Prompt
              </button>
              <button 
                onClick={onBack}
                className="text-gray-600 hover:font-bold hover:text-[#00B360] transition-all duration-300 cursor-pointer"
              >
                Optimization
              </button>
              <button
                onClick={onBack}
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
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Reference Image Generation</h3>
            <p className="text-gray-600 mb-4">Upload reference images, AI will generate new images in similar style</p>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <p className="text-gray-500">Drag images here or click to upload</p>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Choose Files
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface APIStatus {
  openaiConfigured: boolean
  realAPIEnabled: boolean
  currentProvider: string
}

type Feature = 'batch-image' | 'storytelling' | 'prompt-optimization' | 'gallery' | 'home'

export default function Home() {
  const [currentFeature, setCurrentFeature] = useState<Feature>('home')
  const [galleryItems, setGalleryItems] = useState<GeneratedItem[]>([])
  const [apiStatus, setApiStatus] = useState<APIStatus | null>(null)
  
  useEffect(() => {
    // Check API status
    fetch('/api/status')
      .then(res => res.json())
      .then(data => {
        setApiStatus(data)
        console.log('API Status:', data)
      })
      .catch(err => console.error('Failed to get API status:', err))
  }, [])
  
  const addToGallery = (items: GeneratedItem[]) => {
    setGalleryItems((prev: GeneratedItem[]) => [...prev, ...items])
  }

  const goHome = () => {
    setCurrentFeature('home')
  }

  // Debug logging
  console.log('Current feature:', currentFeature)

  if (currentFeature === 'batch-image') {
    console.log('Rendering BatchImageGeneration')
    return <SimpleBatchImageGeneration onBack={goHome} />
  }
  
  if (currentFeature === 'storytelling') {
    console.log('Rendering StorytellingGeneration')
    return <SimpleStorytellingGeneration onBack={goHome} />
  }
  
  if (currentFeature === 'prompt-optimization') {
    console.log('Rendering PromptOptimization')
    return <SimplePromptOptimization onBack={goHome} />
  }
  
  if (currentFeature === 'gallery') {
    return (
      <div className="min-h-screen bg-[#FFFBF8]">
        {/* Top navigation menu - Gallery页面 */}
        <div className="relative z-20">
          <nav className="container mx-auto px-6 py-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                {/* 黑色背景AI图标 */}
                <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <span className="text-xl font-semibold text-gray-800">Creative Studio</span>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <button 
                  onClick={goHome}
                  className="text-gray-600 hover:font-bold hover:text-[#F96C00] transition-all duration-300 cursor-pointer"
                >
                  Reference Images
                </button>
                <button 
                  onClick={goHome}
                  className="text-gray-600 hover:font-bold hover:text-[#67ABF1] transition-all duration-300 cursor-pointer"
                >
                  Prompt
                </button>
                <button 
                  onClick={goHome}
                  className="text-gray-600 hover:font-bold hover:text-[#00B360] transition-all duration-300 cursor-pointer"
                >
                  Optimization
                </button>
                <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  My Gallery
                </button>
              </div>
            </div>
          </nav>
        </div>
        
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-gray-600">Gallery Feature - Save your generated content</p>
              <p className="text-sm text-gray-500 mt-2">Total {galleryItems.length} items</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{backgroundColor: '#FFFBF8'}}>
      {/* Abstract background elements */}
      <div className="absolute inset-0 w-full h-full">
        {/* Main gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 opacity-60"></div>
        
        {/* Abstract geometric elements */}
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-1/3 w-48 h-48 bg-gradient-to-r from-pink-200 to-orange-200 rounded-full opacity-25 blur-2xl animate-bounce"></div>
        <div className="absolute bottom-1/3 left-1/3 w-56 h-56 bg-gradient-to-r from-indigo-200 to-cyan-200 rounded-full opacity-15 blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-r from-yellow-200 to-pink-200 rounded-full opacity-30 blur-xl animate-pulse"></div>
        
        {/* Gradient transition mask */}
        <div className="absolute top-1/2 left-0 right-0 bottom-0 bg-gradient-to-b from-transparent via-[#FFFBF8]/60 to-[#FFFBF8]"></div>
      </div>

      {/* Top navigation menu - 首页 */}
      <div className="relative z-20">
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentFeature('home')}>
              {/* 黑色背景AI图标 */}
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors duration-300">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-semibold text-gray-800 hover:text-gray-600 transition-colors duration-300">Creative Studio</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => {
                  console.log('Clicked batch-image')
                  setCurrentFeature('batch-image')
                }}
                className="text-gray-600 hover:font-bold hover:text-[#F96C00] transition-all duration-300 cursor-pointer"
              >
                Reference Images
              </button>
              <button 
                onClick={() => {
                  console.log('Clicked storytelling')
                  setCurrentFeature('storytelling')
                }}
                className="text-gray-600 hover:font-bold hover:text-[#67ABF1] transition-all duration-300 cursor-pointer"
              >
                Prompt
              </button>
              <button 
                onClick={() => {
                  console.log('Clicked prompt-optimization')
                  setCurrentFeature('prompt-optimization')
                }}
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

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-start justify-center pt-20">
        <main className="container mx-auto px-6 py-4 w-full max-w-7xl">
          {/* Title area - moved down 10px from previous position */}
          <div className="text-center mb-8 animate-fade-in" style={{transform: 'translateY(-20px)'}}>
            <div className="inline-flex items-center justify-center mb-3">
              <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-12"></div>
              <span className="px-4 text-sm text-gray-500 font-medium">AI-Powered Creative Platform</span>
              <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-12"></div>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
              <div className="flex flex-col space-y-3 md:space-y-4 items-center justify-center relative overflow-hidden">
                <div className="relative text-center w-full">
                  <span 
                    className="inline-block transform translate-x-[-50px] sm:translate-x-[-80px] md:translate-x-[-150px]"
                    style={{color: '#8A4B01'}}
                  >
                    Intelligent Creative
                  </span>
                </div>
                <div className="relative text-center w-full">
                  <span 
                    className="text-gray-800 inline-block transform translate-x-[-120px] sm:translate-x-[-50px] md:translate-x-[100px]"
                  >
                    Generation Studio
                  </span>
                </div>
              </div>
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed font-light text-center px-4" style={{fontSize: '1.1rem', lineHeight: '1.7'}}>
              Integrated batch image generation, intelligent prompt creation, and prompt&nbsp;optimization.<br className="hidden sm:block" />
              Make AI your best creative companion
            </p>
          </div>
          
          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch justify-center mb-8" style={{marginTop: '30px'}}>
            <div
              onClick={() => setCurrentFeature('batch-image')}
              className="bg-white hover:bg-[#FFFBF8] px-10 py-14 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-gray-100 group relative flex flex-col h-full"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#F96C00';
                const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                const iconSvg = e.currentTarget.querySelector('.icon-svg') as HTMLElement;
                const getStarted = e.currentTarget.querySelector('.get-started') as HTMLElement;
                if (iconBg) iconBg.style.backgroundColor = '#FEE6D3';
                if (iconSvg) iconSvg.style.color = '#F96C00';
                if (getStarted) getStarted.style.color = '#F96C00';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '';
                const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                const iconSvg = e.currentTarget.querySelector('.icon-svg') as HTMLElement;
                const getStarted = e.currentTarget.querySelector('.get-started') as HTMLElement;
                if (iconBg) iconBg.style.backgroundColor = '#ECD1BA';
                if (iconSvg) iconSvg.style.color = '#AF6714';
                if (getStarted) getStarted.style.color = '#7F4400';
              }}
            >
              <div 
                className="icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300" 
                style={{backgroundColor: '#ECD1BA'}}
              >
                <svg 
                  className="icon-svg w-7 h-7 transition-colors duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  style={{color: '#AF6714'}}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Reference-Based Generation</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-8 flex-grow">Upload reference images to generate standardized prompts and create multiple variations</p>
              <div className="flex items-center justify-between mt-auto">
                <div className="get-started flex items-center text-xs transition-colors duration-300" style={{color: '#7F4400'}}>
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span>Get Started</span>
                </div>
                <div className="text-xs text-gray-400">Image → Prompt</div>
              </div>
            </div>
            
            <div
              onClick={() => setCurrentFeature('storytelling')}
              className="bg-white hover:bg-[#FFFBF8] px-10 py-14 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-gray-100 group relative flex flex-col h-full"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#67ABF1';
                const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                const iconSvg = e.currentTarget.querySelector('.icon-svg') as HTMLElement;
                const getStarted = e.currentTarget.querySelector('.get-started') as HTMLElement;
                if (iconBg) iconBg.style.backgroundColor = '#D7E6F5';
                if (iconSvg) iconSvg.style.color = '#67ABF1';
                if (getStarted) getStarted.style.color = '#67ABF1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '';
                const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                const iconSvg = e.currentTarget.querySelector('.icon-svg') as HTMLElement;
                const getStarted = e.currentTarget.querySelector('.get-started') as HTMLElement;
                if (iconBg) iconBg.style.backgroundColor = '#ECD1BA';
                if (iconSvg) iconSvg.style.color = '#AF6714';
                if (getStarted) getStarted.style.color = '#7F4400';
              }}
            >
              <div className="icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300" style={{backgroundColor: '#ECD1BA'}}>
                <svg className="icon-svg w-7 h-7 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{color: '#AF6714'}}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Prompt Generation</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-8 flex-grow">Generate structured story prompts from themes for creative inspiration</p>
              <div className="flex items-center justify-between mt-auto">
                <div className="get-started flex items-center text-xs transition-colors duration-300" style={{color: '#7F4400'}}>
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span>Get Started</span>
                </div>
                <div className="text-xs text-gray-400">Topic → Prompt</div>
              </div>
            </div>
            
            <div
              onClick={() => setCurrentFeature('prompt-optimization')}
              className="bg-white hover:bg-[#FFFBF8] px-10 py-12 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-gray-100 group relative flex flex-col h-full"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00B360';
                const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                const iconSvg = e.currentTarget.querySelector('.icon-svg') as HTMLElement;
                const getStarted = e.currentTarget.querySelector('.get-started') as HTMLElement;
                if (iconBg) iconBg.style.backgroundColor = '#B1DFCA';
                if (iconSvg) iconSvg.style.color = '#00B360';
                if (getStarted) getStarted.style.color = '#00B360';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '';
                const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                const iconSvg = e.currentTarget.querySelector('.icon-svg') as HTMLElement;
                const getStarted = e.currentTarget.querySelector('.get-started') as HTMLElement;
                if (iconBg) iconBg.style.backgroundColor = '#ECD1BA';
                if (iconSvg) iconSvg.style.color = '#AF6714';
                if (getStarted) getStarted.style.color = '#7F4400';
              }}
            >
              <div className="icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300" style={{backgroundColor: '#ECD1BA'}}>
                <svg className="icon-svg w-7 h-7 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{color: '#AF6714'}}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Prompt Optimization</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-8 flex-grow">Optimize existing prompts to improve generation quality and accuracy</p>
              <div className="flex items-center justify-between mt-auto">
                <div className="get-started flex items-center text-xs transition-colors duration-300" style={{color: '#7F4400'}}>
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span>Get Started</span>
                </div>
                <div className="text-xs text-gray-400">Prompt → Better</div>
              </div>
            </div>
          </div>
        </main>
        
        {/* Bottom status indicator */}
        {apiStatus && (
          <div className="fixed bottom-6 right-6 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border">
            <div className="flex items-center gap-2 text-sm">
              <div className={`w-2 h-2 rounded-full ${
                apiStatus.openaiConfigured ? 'bg-green-500' : 'bg-red-500'
              }`}></div>
              <span className="text-gray-700">
                {apiStatus.realAPIEnabled ? 'OpenAI API' : 'Mock Mode'}
              </span>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  )
}
