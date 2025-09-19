'use client'

import { useState, useEffect } from 'react'
import { GeneratedItem } from '@/types'

// 🐶 小狗设计 - 主页面组件
export default function DogDesignHomepage() {
  const [currentFeature, setCurrentFeature] = useState('home')

  // 🐕 小狗设计的三个核心功能
  const features = [
    {
      id: 'batch-image',
      title: 'Reference-Based Generation',
      description: 'Upload reference images and generate similar styled content with AI assistance',
      icon: 'image',
      color: '#F96C00', // 兴奋橙色
      bgColor: '#FEE6D3',
      defaultColor: '#AF6714'
    },
    {
      id: 'storytelling', 
      title: 'Prompt Generation',
      description: 'Generate creative and detailed prompts for your AI image generation needs',
      icon: 'story',
      color: '#67ABF1', // 平静蓝色
      bgColor: '#E1F5FE',
      defaultColor: '#AF6714'
    },
    {
      id: 'prompt-optimization',
      title: 'Prompt Optimization', 
      description: 'Refine and enhance your existing prompts for better AI generation results',
      icon: 'optimize',
      color: '#00B360', // 开心绿色
      bgColor: '#E8F5E8',
      defaultColor: '#AF6714'
    }
  ]

  if (currentFeature !== 'home') {
    return <div>功能页面开发中...</div>
  }

  return (
    <div className="min-h-screen" style={{backgroundColor: '#FFFBF8'}}>
      {/* 🐶 小狗导航栏 */}
      <div className="relative z-20">
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            {/* Logo区域 */}
            <div className="flex items-center space-x-3">
              {/* 黑色背景AI图标 - 小狗的标志 */}
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-semibold text-gray-800">Creative Studio</span>
            </div>
            
            {/* 导航菜单 */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => setCurrentFeature('batch-image')}
                className="text-gray-600 hover:font-bold hover:text-[#F96C00] transition-all duration-300 cursor-pointer"
              >
                Reference Images
              </button>
              <button 
                onClick={() => setCurrentFeature('storytelling')}
                className="text-gray-600 hover:font-bold hover:text-[#67ABF1] transition-all duration-300 cursor-pointer"
              >
                Prompt
              </button>
              <button 
                onClick={() => setCurrentFeature('prompt-optimization')}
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

      {/* 🐕 主内容区域 */}
      <div className="relative z-10 min-h-screen flex items-start pt-12">
        <main className="container mx-auto px-6 py-4 w-full">
          
          {/* 🎨 标题区域 - 小狗式错位设计 */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center justify-center mb-4">
              <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-12"></div>
              <span className="px-4 text-sm text-gray-500 font-medium">AI-Powered Creative Platform</span>
              <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-12"></div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
              <div className="flex flex-col space-y-2 md:space-y-4 items-center justify-center">
                <div className="relative" style={{transform: 'translateX(-100px)'}}>
                  <span style={{color: '#8A4B01'}}>Intelligent Creative</span>
                </div>
                <div className="relative" style={{transform: 'translateX(-100px)'}}>
                  <span className="text-gray-800" style={{display: 'inline-block', marginLeft: '500px'}}>
                    Generation Studio
                  </span>
                </div>
              </div>
            </h1>
            
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed font-light" style={{fontSize: '1.05rem'}}>
              Integrated batch image generation, intelligent prompt creation, and prompt optimization. Make AI your best creative companion
            </p>
          </div>
          
          {/* 🃏 功能卡片区域 - 小狗的三个玩具 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-5xl mx-auto items-stretch mb-8">
            
            {features.map((feature, index) => (
              <div
                key={feature.id}
                onClick={() => setCurrentFeature(feature.id)}
                className="bg-white hover:bg-[#FFFBF8] px-10 py-14 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-gray-100 group relative flex flex-col h-full"
                onMouseEnter={(e) => {
                  // 🐶 小狗的摇尾巴效果
                  e.currentTarget.style.borderColor = feature.color;
                  const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                  const iconSvg = e.currentTarget.querySelector('.icon-svg') as HTMLElement;
                  const getStarted = e.currentTarget.querySelector('.get-started') as HTMLElement;
                  if (iconBg) iconBg.style.backgroundColor = feature.bgColor;
                  if (iconSvg) iconSvg.style.color = feature.color;
                  if (getStarted) getStarted.style.color = feature.color;
                }}
                onMouseLeave={(e) => {
                  // 🐕 恢复平静状态
                  e.currentTarget.style.borderColor = '';
                  const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                  const iconSvg = e.currentTarget.querySelector('.icon-svg') as HTMLElement;
                  const getStarted = e.currentTarget.querySelector('.get-started') as HTMLElement;
                  if (iconBg) iconBg.style.backgroundColor = '#ECD1BA';
                  if (iconSvg) iconSvg.style.color = feature.defaultColor;
                  if (getStarted) getStarted.style.color = '#7F4400';
                }}
              >
                {/* 图标区域 */}
                <div 
                  className="icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300" 
                  style={{backgroundColor: '#ECD1BA'}}
                >
                  <svg 
                    className="icon-svg w-7 h-7 transition-colors duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    style={{color: feature.defaultColor}}
                  >
                    {/* 根据功能类型渲染不同图标 */}
                    {feature.icon === 'image' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    )}
                    {feature.icon === 'story' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                    )}
                    {feature.icon === 'optimize' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a6.759 6.759 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    )}
                  </svg>
                </div>
                
                {/* 文字内容 */}
                <h3 className="text-xl font-bold text-gray-800 mb-4 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed flex-grow mb-6 font-light">
                  {feature.description}
                </p>
                
                {/* 底部行动按钮 */}
                <div className="flex items-center justify-between mt-auto">
                  <span 
                    className="get-started font-medium transition-colors duration-300" 
                    style={{color: '#7F4400'}}
                  >
                    Get Started
                  </span>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
          
          {/* 🌟 底部装饰区域 */}
          <div className="text-center mt-16 mb-8">
            <p className="text-sm text-gray-400 font-light">
              🐶 Designed with love - Warm • Reliable • Creative
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}

// 🎨 小狗设计的核心样式（CSS-in-JS形式）
const dogDesignStyles = {
  // 主要配色
  colors: {
    primaryBg: '#FFFBF8',      // 奶白色背景
    mainColor: '#AF6714',      // 小狗毛色
    hoverOrange: '#F96C00',    // 兴奋橙色  
    hoverBlue: '#67ABF1',      // 平静蓝色
    hoverGreen: '#00B360',     // 开心绿色
    backgroundWarm: '#ECD1BA', // 温暖背景
    textPrimary: '#8A4B01',    // 深色标题
    textSecondary: '#7F4400',  // 次级文字
  },
  
  // 动画效果
  animations: {
    cardHover: 'transform: scale(1.02); transition: all 0.3s ease;',
    iconGlow: 'transition: color 0.3s ease, background-color 0.3s ease;',
    buttonCharm: 'transform: scale(1.05); transition: transform 0.3s ease;',
  },
  
  // 阴影系统
  shadows: {
    warm: 'box-shadow: 0 4px 6px -1px rgba(175, 103, 20, 0.1);',
    warmLg: 'box-shadow: 0 10px 15px -3px rgba(175, 103, 20, 0.1), 0 4px 6px -2px rgba(175, 103, 20, 0.05);',
  }
}
