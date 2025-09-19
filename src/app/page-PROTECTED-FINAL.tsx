'use client'

import { useState, useEffect } from 'react'
import { GeneratedItem } from '@/types'

export default function CopilotGalleryApp() {
  const [currentFeature, setCurrentFeature] = useState<'home' | 'gallery' | 'storytelling' | 'batch' | 'prompt-optimization'>('home')
  const [galleryItems, setGalleryItems] = useState<GeneratedItem[]>([])
  
  // 打印当前功能状态
  useEffect(() => {
    console.log('Current feature:', currentFeature)
  }, [currentFeature])

  const featureCards = [
    {
      id: 'storytelling',
      title: '故事情节生成',
      description: '基于主题创建引人入胜的故事情节',
      icon: '📚',
      gradient: 'from-blue-500 to-purple-600',
      hoverColor: 'hover:border-blue-300'
    },
    {
      id: 'batch',
      title: '批量图像生成',
      description: '一次性生成多个相关图像',
      icon: '🎨',
      gradient: 'from-green-500 to-blue-500',
      hoverColor: 'hover:border-green-300'
    },
    {
      id: 'prompt-optimization',
      title: '提示词优化',
      description: '智能优化您的创作提示词',
      icon: '⚡',
      gradient: 'from-yellow-500 to-orange-500',
      hoverColor: 'hover:border-yellow-300'
    }
  ]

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
            <div className="flex items-center space-x-3">
              {/* 黑色背景AI图标 */}
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-semibold text-gray-800">Creative Studio</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button className="text-gray-600 hover:font-bold hover:text-[#F96C00] transition-all duration-300 cursor-pointer">
                Reference Images
              </button>
              <button className="text-gray-600 hover:font-bold hover:text-[#67ABF1] transition-all duration-300 cursor-pointer">
                Prompt
              </button>
              <button className="text-gray-600 hover:font-bold hover:text-[#AF6714] transition-all duration-300 cursor-pointer">
                Output
              </button>
              <button 
                onClick={() => setCurrentFeature('gallery')}
                className="text-gray-600 hover:font-bold hover:text-[#6B6B6B] transition-all duration-300 cursor-pointer"
              >
                My Gallery
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* 优化后的标题区域 - 使用transform向上移动 */}
      <div className="relative z-10 text-center pt-16 pb-8" style={{ transform: 'translateY(-20px)' }}>
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
              小狗 AI
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-4 font-light">
            智能创作助手 - 释放您的创意潜能
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            探索AI驱动的创作工具，从故事情节到图像生成，让创意无限延伸
          </p>
        </div>
      </div>

      {/* Feature cards with improved spacing */}
      <div className="relative z-10 container mx-auto px-6" style={{ marginTop: '30px' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featureCards.map((card) => (
              <div
                key={card.id}
                onClick={() => setCurrentFeature(card.id as any)}
                className={`bg-white hover:bg-[#FFFBF8] px-10 py-14 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-gray-100 ${card.hoverColor} group relative flex flex-col h-full`}
              >
                <div className="w-12 h-12 bg-gray-100 group-hover:bg-blue-50 rounded-xl flex items-center justify-center mb-3 transition-colors duration-300">
                  <span className="text-2xl">{card.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-gray-600 leading-relaxed flex-grow">
                  {card.description}
                </p>
                <div className="mt-6 flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-300">
                  开始使用
                  <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer spacing */}
      <div className="h-20"></div>
    </div>
  )
}
