'use client'

import { GeneratedItem } from '@/types'

interface StorytellingGenerationProps {
  onAddToGallery: (items: GeneratedItem[]) => void
  onBack: () => void
}

export default function StorytellingGeneration({ onAddToGallery, onBack }: StorytellingGenerationProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Storytelling Prompt Generation</h1>
              <p className="text-gray-600">Create engaging storytelling prompts with AI-generated visuals</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">测试页面</h3>
              <p className="text-gray-600 mb-8">如果您能看到这个页面，说明组件基本功能正常</p>
            </div>

            <div className="space-y-6">
              <div>
                <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
                  故事主题 *
                </label>
                <input
                  id="topic"
                  type="text"
                  placeholder="例如：奇幻冒险、科幻探索、悬疑侦探..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="conditions" className="block text-sm font-medium text-gray-700 mb-2">
                  附加条件（可选）
                </label>
                <textarea
                  id="conditions"
                  placeholder="例如：包含魔法元素、设定在中世纪、适合儿童..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">提示词数量</label>
                <div className="flex gap-4">
                  <button className="px-6 py-2 rounded-lg font-medium transition-colors bg-blue-600 text-white">
                    5 个提示词
                  </button>
                  <button className="px-6 py-2 rounded-lg font-medium transition-colors bg-gray-100 text-gray-700 hover:bg-gray-200">
                    10 个提示词
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                生成故事提示词
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
