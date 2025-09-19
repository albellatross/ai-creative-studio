'use client'

import { useState } from 'react'
import { GeneratedItem, GeneratedImage } from '@/types'

interface StorytellingGenerationProps {
  onAddToGallery: (items: GeneratedItem[]) => void
  onBack: () => void
}

export default function StorytellingGeneration({ onAddToGallery, onBack }: StorytellingGenerationProps) {
  const [topic, setTopic] = useState('')
  const [additionalConditions, setAdditionalConditions] = useState('')
  const [promptCount, setPromptCount] = useState<5 | 10>(5)
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<GeneratedItem[]>([])
  const [selectedImages, setSelectedImages] = useState<GeneratedImage[]>([])
  const [step, setStep] = useState<'input' | 'generating' | 'results'>('input')

  const generateStorytellingPrompts = async () => {
    if (!topic.trim()) return

    setIsGenerating(true)
    setStep('generating')
    
    try {
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 2000))
      const mockResults = generateMockStorytellingResults()
      setResults(mockResults)
      setStep('results')
    } catch (error) {
      console.error('Error generating storytelling prompts:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateMockStorytellingResults = (): GeneratedItem[] => {
    const storyPrompts = [
      `Create a ${topic} story with a brave protagonist discovering an ancient secret, featuring dramatic lighting, mystical atmosphere, and cinematic composition`,
      `Create a ${topic} adventure with unexpected friendship bonds, warm natural lighting, emotional depth, and narrative storytelling elements`,
      `Create a ${topic} tale with magical transformation themes, ethereal lighting effects, fantasy atmosphere, and enchanting visual style`,
      `Create a ${topic} journey with heroic challenges overcome, dynamic action lighting, epic scale, and inspiring visual narrative`,
      `Create a ${topic} saga with mysterious ancient powers, dramatic shadows and highlights, atmospheric mood, and legendary storytelling style`
    ].slice(0, promptCount)

    return storyPrompts.map((prompt, i) => ({
      id: `mock_story_${Date.now()}_${i}`,
      type: 'storytelling' as const,
      prompt,
      topic,
      additionalConditions,
      timestamp: Date.now(),
      images: Array.from({ length: Math.floor(Math.random() * 3) + 3 }, (_, j) => ({
        id: `image_${Date.now()}_${i}_${j}`,
        url: `https://picsum.photos/400/300?random=${Date.now()}_${i}_${j}`,
        prompt,
        selected: false,
        conversationLink: '',
        format: 'landscape' as const
      }))
    }))
  }

  const toggleImageSelection = (imageId: string, resultIndex: number) => {
    const result = results[resultIndex]
    const image = result.images?.find(img => img.id === imageId)
    if (!image) return

    const isSelected = selectedImages.some(img => img.id === imageId)
    
    if (isSelected) {
      setSelectedImages(prev => prev.filter(img => img.id !== imageId))
    } else {
      setSelectedImages(prev => [...prev, { ...image, selected: true }])
    }
  }

  const addSelectedToGallery = () => {
    if (selectedImages.length > 0) {
      const selectedResult: GeneratedItem = {
        ...results[0],
        images: selectedImages
      }
      onAddToGallery([selectedResult])
      setSelectedImages([])
    }
  }

  const addAllToGallery = () => {
    if (results.length > 0) {
      onAddToGallery(results)
      setSelectedImages([])
    }
  }

  const resetGeneration = () => {
    setTopic('')
    setAdditionalConditions('')
    setResults([])
    setSelectedImages([])
    setStep('input')
  }

  if (step === 'input') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] p-6">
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
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Create Story Prompts</h3>
                <p className="text-gray-600 mb-8">Generate creative storytelling prompts with visual imagery</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
                    Story Topic *
                  </label>
                  <input
                    id="topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., fantasy adventure, sci-fi exploration, mystery detective..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="conditions" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Conditions (Optional)
                  </label>
                  <textarea
                    id="conditions"
                    value={additionalConditions}
                    onChange={(e) => setAdditionalConditions(e.target.value)}
                    placeholder="e.g., include magical elements, set in medieval times, family-friendly..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Number of Prompts</label>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setPromptCount(5)}
                      className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                        promptCount === 5
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      5 Prompts
                    </button>
                    <button
                      onClick={() => setPromptCount(10)}
                      className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                        promptCount === 10
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      10 Prompts
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {topic.trim() && (
            <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Generation Preview</h3>
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 mb-6">
                    AI will generate {promptCount} storytelling prompts about "{topic}" with:
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      Standardized storytelling format
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      Creative narrative elements and themes
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      3-5 visual images per prompt
                    </li>
                    {additionalConditions && (
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        Custom conditions: {additionalConditions}
                      </li>
                    )}
                  </ul>
                  <button
                    onClick={generateStorytellingPrompts}
                    disabled={!topic.trim() || isGenerating}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                  >
                    Generate Story Prompts
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (step === 'generating') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Generating Story Prompts</h2>
          <p className="text-gray-600">Creating {promptCount} storytelling prompts about "{topic}"...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFBF8] p-6">
      <div className="max-w-7xl mx-auto">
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
              <h1 className="text-2xl font-bold text-gray-900">Generated Story Prompts</h1>
              <p className="text-gray-600">Select images to add to your gallery</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={resetGeneration}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              New Generation
            </button>
            {selectedImages.length > 0 && (
              <button
                onClick={addSelectedToGallery}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Selected ({selectedImages.length})
              </button>
            )}
            <button
              onClick={addAllToGallery}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Add All to Gallery
            </button>
          </div>
        </div>

        <div className="grid gap-8">
          {results.map((result, index) => (
            <div key={result.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Story Prompt {index + 1}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                  {result.prompt}
                </p>
              </div>
              
              {result.images && result.images.length > 0 && (
                <div>
                  <h4 className="text-md font-medium text-gray-800 mb-3">Generated Images</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {result.images.map((image) => {
                      const isSelected = selectedImages.some(img => img.id === image.id)
                      return (
                        <div key={image.id} className="relative group">
                          <div className={`relative overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                            isSelected ? 'border-blue-500 shadow-lg' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <img
                              src={image.url}
                              alt={`Generated image for ${result.topic}`}
                              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                              onClick={() => toggleImageSelection(image.id, index)}
                            />
                            {isSelected && (
                              <div className="absolute inset-0 bg-blue-500 bg-opacity-20 flex items-center justify-center">
                                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
