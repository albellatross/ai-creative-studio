import { ReactNode } from 'react'

interface FeatureCardProps {
  title: string
  description: string
  icon: ReactNode
  onClick: () => void
}

export default function FeatureCard({ title, description, icon, onClick }: FeatureCardProps) {
  return (
    <div 
      className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 cursor-pointer group relative overflow-hidden transition-all duration-300 hover:shadow-xl shadow-md border border-stone-200/40 flex flex-col h-full hover:scale-[1.01] hover:-translate-y-0.5"
      style={{
        borderColor: 'rgba(116, 87, 64, 0.08)',
      }}
      onClick={onClick}
    >
      {/* 更轻盈的背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50/60 via-amber-50/40 to-orange-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
      
      {/* 柔和的光效 */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-200/6 to-orange-200/4 blur-2xl -translate-y-6 translate-x-6 group-hover:scale-110 transition-all duration-400 ease-out"></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-stone-200/4 to-amber-200/3 blur-xl translate-y-4 -translate-x-4 group-hover:scale-105 transition-all duration-300"></div>
      
      {/* 精致的边框光效 */}
      <div 
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(135deg, rgba(116, 87, 64, 0.06), rgba(139, 90, 43, 0.04), rgba(160, 82, 45, 0.03))',
          padding: '1px'
        }}
      >
        <div className="w-full h-full rounded-2xl bg-white/95"></div>
      </div>
      
      {/* 图标容器 - 固定高度确保对齐 */}
      <div className="relative z-10 text-center mb-6 flex-shrink-0">
        <div className="inline-flex items-center justify-center mb-4 group-hover:scale-105 transition-all duration-300 h-16">
          {icon}
        </div>
        {/* 标题容器 - 固定高度确保对齐 */}
        <div className="h-14 flex items-center justify-center">
          <h3 
            className="text-xl font-bold text-gray-800 transition-colors duration-300"
            style={{ color: 'group-hover:#8B5A2B' }}
          >
            <span className="group-hover:text-amber-800">{title}</span>
          </h3>
        </div>
      </div>
      
      {/* 描述容器 - 左对齐，固定高度确保按钮对齐 */}
      <div className="relative z-10 flex-grow mb-6">
        <p className="text-gray-600 group-hover:text-stone-700 leading-relaxed text-sm text-left h-20 flex items-start transition-colors duration-300">{description}</p>
      </div>
      
      {/* 底部按钮 - 自动对齐到底部 */}
      <div className="relative z-10 mt-auto">
        <div 
          className="w-full text-center py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 group-hover:shadow-sm border border-transparent"
          style={{
            background: 'linear-gradient(135deg, #FEFDFB 0%, #FAF8F5 100%)',
            color: '#6B5B47',
            borderColor: 'rgba(116, 87, 64, 0.08)'
          }}
        >
          <span className="group-hover:text-stone-800 transition-colors duration-300">Get Started</span>
          <div className="inline-block ml-2 group-hover:translate-x-0.5 group-hover:scale-105 transition-all duration-300" style={{
            color: '#8B5A2B'
          }}>
            →
          </div>
        </div>
      </div>

      {/* 精致的流光效果 */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 opacity-0 group-hover:opacity-100"></div>
      
      {/* 点击反馈 */}
      <div 
        className="absolute inset-0 rounded-2xl opacity-0 group-active:opacity-5 group-active:animate-pulse transition-opacity duration-150"
        style={{
          background: 'linear-gradient(135deg, #745740, #8B5A2B)'
        }}
      ></div>
    </div>
  )
}
