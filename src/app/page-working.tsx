'use client'

import { useState } from 'react'
import NavigationHeader from '@/components/NavigationHeader'

export default function Page() {
  const [currentFeature, setCurrentFeature] = useState<'home' | 'reference' | 'storytelling' | 'optimization' | 'gallery' | 'conversation-links'>('home')

  const handleNavigate = (feature: 'home' | 'reference' | 'storytelling' | 'optimization' | 'gallery' | 'conversation-links') => {
    setCurrentFeature(feature)
  }

  const renderCurrentFeature = () => {
    switch (currentFeature) {
      case 'home':
        return (
          <div className="container mx-auto px-4 py-12">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                🐕 小狗AI画廊
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                欢迎来到AI创意工坊，这里有最先进的AI图像生成和优化工具
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                <div 
                  onClick={() => handleNavigate('reference')}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer border border-gray-200"
                >
                  <div className="text-4xl mb-4">🖼️</div>
                  <h3 className="text-xl font-semibold mb-2">参考图生成</h3>
                  <p className="text-gray-600">上传参考图片，生成相似风格的AI图像</p>
                </div>
                
                <div 
                  onClick={() => handleNavigate('storytelling')}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer border border-gray-200"
                >
                  <div className="text-4xl mb-4">📚</div>
                  <h3 className="text-xl font-semibold mb-2">故事生成</h3>
                  <p className="text-gray-600">AI生成配图故事，图文并茂</p>
                </div>
                
                <div 
                  onClick={() => handleNavigate('optimization')}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer border border-gray-200"
                >
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="text-xl font-semibold mb-2">提示词优化</h3>
                  <p className="text-gray-600">智能优化你的AI绘画提示词</p>
                </div>
                
                <div 
                  onClick={() => handleNavigate('gallery')}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer border border-gray-200"
                >
                  <div className="text-4xl mb-4">🎨</div>
                  <h3 className="text-xl font-semibold mb-2">作品画廊</h3>
                  <p className="text-gray-600">查看和管理你的AI创作作品</p>
                </div>
                
                <div 
                  onClick={() => handleNavigate('conversation-links')}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer border border-gray-200"
                >
                  <div className="text-4xl mb-4">🔗</div>
                  <h3 className="text-xl font-semibold mb-2">对话链接</h3>
                  <p className="text-gray-600">管理AI对话链接和分享</p>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'reference':
        return (
          <div className="container mx-auto px-4 py-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">参考图生成</h2>
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <p className="text-gray-600 mb-4">此功能正在开发中...</p>
                <p className="text-sm text-gray-500">即将支持上传参考图片并生成相似风格的AI图像</p>
              </div>
            </div>
          </div>
        )
      
      case 'storytelling':
        return (
          <div className="container mx-auto px-4 py-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">故事生成</h2>
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <p className="text-gray-600 mb-4">此功能正在开发中...</p>
                <p className="text-sm text-gray-500">即将支持AI生成配图故事功能</p>
              </div>
            </div>
          </div>
        )
      
      case 'optimization':
        return (
          <div className="container mx-auto px-4 py-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">提示词优化</h2>
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <p className="text-gray-600 mb-4">此功能正在开发中...</p>
                <p className="text-sm text-gray-500">即将支持智能优化AI绘画提示词</p>
              </div>
            </div>
          </div>
        )
      
      case 'gallery':
        return (
          <div className="container mx-auto px-4 py-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">作品画廊</h2>
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <p className="text-gray-600 mb-4">此功能正在开发中...</p>
                <p className="text-sm text-gray-500">即将支持查看和管理AI创作作品</p>
              </div>
            </div>
          </div>
        )
      
      case 'conversation-links':
        return (
          <div className="container mx-auto px-4 py-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">对话链接</h2>
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <p className="text-gray-600 mb-4">此功能正在开发中...</p>
                <p className="text-sm text-gray-500">即将支持管理AI对话链接和分享功能</p>
              </div>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <NavigationHeader 
        currentFeature={currentFeature} 
        onNavigate={handleNavigate} 
      />
      {renderCurrentFeature()}
    </div>
  )
}
