'use client'

import { useState } from 'react'
import { GeneratedItem, OptimizationResult } from '@/types'

interface PromptOptimizationProps {
  onAddToGallery: (items: GeneratedItem[]) => void
  onBack: () => void
}

export default function PromptOptimization({ onAddToGallery, onBack }: PromptOptimizationProps) {
  const [inputPrompts, setInputPrompts] = useState('')
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [results, setResults] = useState<GeneratedItem[]>([])

  const optimizePrompts = async () => {
    if (!inputPrompts.trim()) return

    setIsOptimizing(true)
    
    try {
      // Split input prompts by lines and filter empty ones
      const promptList = inputPrompts.split('\n').filter(p => p.trim())
      
      // Call real API to optimize prompts
      const response = await fetch('/api/optimize-prompts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompts: promptList
        }),
      })

      const data = await response.json()

      if (data.success && data.results) {
        setResults(data.results)
      } else {
        console.error('Failed to optimize prompts:', data.error)
        // Error notification can be added here
      }
    } catch (error) {
      console.error('Error calling optimization API:', error)
      // Error notification can be added here
    }
    
    setIsOptimizing(false)
  }

  const addSelectedToGallery = () => {
    onAddToGallery(results)
    setInputPrompts('')
    setResults([])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors mr-4"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Prompt Optimization</h1>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">Upload/Input Existing Prompts</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prompt List (one per line)
              </label>
              <textarea
                value={inputPrompts}
                onChange={(e) => setInputPrompts(e.target.value)}
                placeholder="Please enter your prompts, one per line, for example:
A beautiful sunset over mountains
Cat sitting on a windowsill
Modern city skyline at night"
                className="w-full h-40 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-orange-500 focus:border-transparent font-mono text-sm"
              />
              <p className="text-xs text-gray-500 mt-1">
                Supports multiple prompts, one per line. System will automatically convert to standard format and generate variants.
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center mt-6">
            <div className="text-sm text-gray-600">
              <p>Each original prompt will generate:</p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>1 standardized format version</li>
                <li>3 variants with replaced subjects/objects</li>
                <li>Each version generates 3-5 images</li>
              </ul>
            </div>
            <button
              onClick={optimizePrompts}
              disabled={!inputPrompts.trim() || isOptimizing}
              className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors disabled:bg-gray-400"
            >
              {isOptimizing ? 'Optimizing...' : 'Start Optimization'}
            </button>
          </div>
        </div>

        {results.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">
                Optimization Results ({Math.ceil(results.length / 4)} Original → {results.length} Optimized Versions)
              </h2>
              <button
                onClick={addSelectedToGallery}
                className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
              >
                Add All to Gallery
              </button>
            </div>
            
            <div className="space-y-8">
              {/* Group results by original prompt */}
              {Array.from({ length: Math.ceil(results.length / 4) }).map((_, groupIndex) => {
                const groupResults = results.slice(groupIndex * 4, (groupIndex + 1) * 4)
                const standardized = groupResults[0]
                const variants = groupResults.slice(1)

                return (
                  <div key={groupIndex} className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-medium text-gray-800 mb-4">
                      Optimization Group {groupIndex + 1}
                    </h3>
                    
                    {/* Standardized version */}
                    <div className="mb-6 p-4 bg-white rounded border-l-4 border-orange-500">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-orange-700">Standardized Version</h4>
                        <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
                          Standard Format
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-4 bg-orange-50 p-3 rounded">
                        {standardized.prompt}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                        {standardized.images.map((image) => (
                          <div key={image.id} className="relative group">
                            <div className={`relative ${
                              image.format === 'portrait' ? 'aspect-[3/4]' :
                              image.format === 'square' ? 'aspect-square' :
                              'aspect-[4/3]'
                            }`}>
                              <img
                                src={image.url}
                                alt={`Standard ${image.format}`}
                                className="w-full h-full object-cover rounded"
                              />
                              <div className="absolute top-1 right-1">
                                <span className="text-xs bg-black bg-opacity-70 text-white px-1 py-0.5 rounded">
                                  {image.format.charAt(0).toUpperCase()}
                                </span>
                              </div>
                            </div>
                            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center">
                              <div className="text-center space-y-1">
                                <button className="bg-white text-black px-2 py-1 rounded text-xs block">
                                  Select
                                </button>
                                <a
                                  href={image.conversationLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="bg-blue-600 text-white px-1 py-0.5 rounded text-xs hover:bg-blue-700 block"
                                >
                                  Chat
                                </a>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500 mb-2">
                        Total {standardized.images.length} images, each with an independent Conversation Link
                      </p>
                    </div>

                    {/* Variants */}
                    <div className="space-y-4">
                      <h4 className="font-medium text-gray-700">Variant Versions</h4>
                      {variants.map((variant, varIndex) => (
                        <div key={variant.id} className="p-4 bg-white rounded border-l-4 border-gray-300">
                          <div className="flex justify-between items-start mb-3">
                            <h5 className="font-medium text-gray-600">Variant {varIndex + 1}</h5>
                            <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                              Replacement Variant
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-4 bg-gray-50 p-3 rounded">
                            {variant.prompt}
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                            {variant.images.map((image) => (
                              <div key={image.id} className="relative group">
                                <div className={`relative ${
                                  image.format === 'portrait' ? 'aspect-[3/4]' :
                                  image.format === 'square' ? 'aspect-square' :
                                  'aspect-[4/3]'
                                }`}>
                                  <img
                                    src={image.url}
                                    alt={`Variant ${image.format}`}
                                    className="w-full h-full object-cover rounded"
                                  />
                                  <div className="absolute top-1 right-1">
                                    <span className="text-xs bg-black bg-opacity-70 text-white px-1 py-0.5 rounded">
                                      {image.format.charAt(0).toUpperCase()}
                                    </span>
                                  </div>
                                </div>
                                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center">
                                  <div className="text-center space-y-1">
                                    <button className="bg-white text-black px-2 py-1 rounded text-xs block">
                                      Select
                                    </button>
                                    <a
                                      href={image.conversationLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="bg-blue-600 text-white px-1 py-0.5 rounded text-xs hover:bg-blue-700 block"
                                    >
                                      Chat
                                    </a>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-gray-500 mb-2">
                            Total {variant.images.length} images, each with an independent Conversation Link
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
