import React from 'react'

type Feature = 'reference' | 'storytelling' | 'optimization' | 'gallery' | 'conversation-links'

export default function DogHome({ onSelect }: { onSelect: (f: Feature) => void }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--primary-bg, #FFFBF8)' }}>
      {/* Top navigation */}
      <div className="relative z-20">
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-semibold text-gray-800">Creative Studio</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onSelect('reference')}
                className="text-gray-600 transition-all duration-300 hover:font-bold hover:text-[#F96C00]"
              >
                Reference Images
              </button>
              <button 
                onClick={() => onSelect('storytelling')}
                className="text-gray-600 transition-all duration-300 hover:font-bold hover:text-[#67ABF1]"
              >
                Prompt
              </button>
              <button 
                onClick={() => onSelect('optimization')}
                className="text-gray-600 transition-all duration-300 hover:font-bold hover:text-[#00B360]"
              >
                Optimization
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Title */}
  <div className="text-center mb-8">
    <h1 className="title-optimization mb-6 tracking-tight leading-tight">
          <div className="flex flex-col space-y-2 md:space-y-4 items-center justify-center">
            <div className="relative" style={{ transform: 'translateX(-100px)' }}>
              <span style={{ color: 'var(--text-primary, #8A4B01)' }}>Intelligent Creative</span>
            </div>
            <div className="relative" style={{ transform: 'translateX(-100px)' }}>
      <span className="text-gray-800 inline-block typewriter" style={{ marginLeft: 500 }}>
                Generation Studio
              </span>
            </div>
          </div>
        </h1>
    <p className="subtitle-optimization">更强的层次、更柔和的背景、更顺滑的交互</p>
  </div>

      {/* Cards */}
      <div className="px-6 pb-12">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 card-grid max-w-5xl mx-auto items-stretch mb-8">
          {/* Card: Reference Images */}
          <DogCard
            title="参考图像生成"
            desc="基于参考图像生成高质量的图像变体，保持原始风格与构图。"
            onClick={() => onSelect('reference')}
            badges={[
              { text: '图像生成' },
              { text: '风格保持' },
              { text: '批量处理' },
            ]}
          />

          {/* Card: Storytelling */}
          <DogCard
            title="故事叙述生成"
            desc="根据主题生成连贯的视觉故事，构建完整的叙事体验。"
            onClick={() => onSelect('storytelling')}
            badges={[
              { text: '故事创作' },
              { text: '连续叙述' },
              { text: '视觉连贯' },
            ]}
          />

          {/* Card: Prompt Optimization */}
          <DogCard
            title="提示词优化"
            desc="智能分析并改进提示词，提供多个优化版本以提升效果。"
            onClick={() => onSelect('optimization')}
            badges={[
              { text: '智能优化' },
              { text: '效果提升' },
              { text: '多版本生成' },
            ]}
          />
        </div>
      </div>
    </div>
  )
}

function DogCard({
  title,
  desc,
  badges,
  onClick,
}: {
  title: string
  desc: string
  badges: { text: string }[]
  onClick: () => void
}) {
  const onEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    card.style.borderColor = '#F96C00'
    const iconBg = card.querySelector('.icon-bg') as HTMLElement | null
    const iconSvg = card.querySelector('.icon-svg') as HTMLElement | null
    if (iconBg) iconBg.style.backgroundColor = '#FEE6D3'
    if (iconSvg) (iconSvg.style as any).color = '#F96C00'
  }
  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    card.style.borderColor = ''
    const iconBg = card.querySelector('.icon-bg') as HTMLElement | null
    const iconSvg = card.querySelector('.icon-svg') as HTMLElement | null
    if (iconBg) iconBg.style.backgroundColor = '#ECD1BA'
    if (iconSvg) (iconSvg.style as any).color = '#AF6714'
  }
  return (
    <div
      onClick={onClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="bg-white hover:bg-[#FFFBF8] px-10 py-14 rounded-2xl shadow-lg hover:shadow-2xl cursor-pointer border border-gray-100 group relative flex flex-col h-full card-hover animate-card-enter card-padding"
    >
      <div
        className="icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-5 icon-glow icon-spin"
        style={{ backgroundColor: '#ECD1BA' }}
      >
        <svg className="icon-svg w-7 h-7" style={{ color: '#AF6714' }} viewBox="0 0 24 24" fill="none">
          <path d="M12 6v12M6 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-4 title-secondary">{title}</h3>
      <p className="text-gray-600 leading-relaxed flex-grow mb-6 text-body">{desc}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {badges.map((b, i) => (
          <span key={i} className="px-3 py-1 text-xs font-medium bg-amber-100/60 text-amber-800 rounded-full">
            {b.text}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto">
        <span className="get-started font-medium" style={{ color: '#7F4400' }}>
          Get Started
        </span>
        <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 button-charm" viewBox="0 0 24 24" fill="none">
          <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}
