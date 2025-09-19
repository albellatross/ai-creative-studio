'use client'

import { useState } from 'react'
import { GeneratedItem, GeneratedImage, StandardizedPrompt, AspectRatio } from '@/types'
import { mockCopilotAPI } from '@/lib/copilot-api'
import ImagePreview from './ImagePreview'
import SafeImage from './SafeImage'

interface StorytellingGenerationProps {
  onAddToGallery: (items: GeneratedItem[]) => void
  onBack: () => void
}

export default function StorytellingGeneration({ onAddToGallery, onBack }: StorytellingGenerationProps) {
  const [topic, setTopic] = useState('')
  const [additionalConditions, setAdditionalConditions] = useState('')
  const [cameraAngle, setCameraAngle] = useState('')
  const [lighting, setLighting] = useState('')
  const [artStyle, setArtStyle] = useState('')
  const [promptCount, setPromptCount] = useState<5 | 10>(5)
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<GeneratedItem[]>([])
  const [selectedImages, setSelectedImages] = useState<GeneratedImage[]>([])
  const [step, setStep] = useState<'input' | 'generating' | 'results'>('input')
  const [previewImage, setPreviewImage] = useState<GeneratedImage | null>(null)

  const generateStorytellingPrompts = async () => {
    if (!topic.trim()) return

    setIsGenerating(true)
    setStep('generating')
    
    try {
      // Build conditions string
      const conditions = [additionalConditions, cameraAngle, lighting, artStyle]
        .filter(Boolean)
        .join(', ')

      // Use mock API to generate storytelling prompts
      const { prompts } = await mockCopilotAPI.generateStorytellingPrompts(
        topic, 
        promptCount, 
        conditions || undefined
      )
      
      // Generate images for each prompt
      const resultsWithImages = await Promise.all(
        prompts.map(async (prompt, i) => {
          const images = await mockCopilotAPI.generateImagesFromPrompt(prompt, 3)
          
          return {
            id: `story-${Date.now()}-${i}`,
            prompt: prompt.formattedPrompt,
            standardizedPrompt: prompt,
            images,
            timestamp: Date.now(),
            type: 'storytelling' as const,
            topic,
            additionalConditions: conditions || undefined,
            conversationLinks: images.map(img => img.conversationLink)
          }
        })
      )
      
      setResults(resultsWithImages)
      setStep('results')
    } catch (error) {
      console.error('Error generating storytelling prompts:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleImageSelect = (image: GeneratedImage) => {
    setSelectedImages(prev => {
      const isSelected = prev.find(img => img.id === image.id)
      if (isSelected) {
        return prev.filter(img => img.id !== image.id)
      } else {
        return [...prev, image]
      }
    })
  }

  const handleImageClick = (image: GeneratedImage, event: React.MouseEvent) => {
    // If shift or ctrl/cmd is held, do selection instead of preview
    if (event.shiftKey || event.ctrlKey || event.metaKey) {
      handleImageSelect(image)
    } else {
      setPreviewImage(image)
    }
  }

  // Get all images for preview navigation
  const allImages = results.flatMap(result => result.images)

  const addSelectedToGallery = () => {
    if (selectedImages.length > 0 && results.length > 0) {
      const selectedResults = results.map(result => ({
        ...result,
        images: result.images.filter(img => 
          selectedImages.some(selected => selected.id === img.id)
        )
      })).filter(result => result.images.length > 0)
      
      onAddToGallery(selectedResults)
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
    setCameraAngle('')
    setLighting('')
    setArtStyle('')
    setResults([])
    setSelectedImages([])
    setStep('input')
  }

  // Input UI
  if (step === 'input') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] p-6">
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
                </svg>
              </div>
              <span className="text-lg font-semibold text-gray-800">AI Creative Studio</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button 
                onClick={onBack}
                className="text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
              >
                Reference Images
              </button>
              <button className="text-purple-600 font-medium">
                Storytelling
              </button>
              <button 
                onClick={onBack}
                className="text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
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

        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Storytelling Prompt Generator</h1>
              <p className="text-gray-600 mt-2">Create batch storytelling prompts for creative expansion</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="space-y-6">
              {/* Topic - Required */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Topic (Required) *
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., animal protection and environmental conservation"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This will be the central theme for all generated storytelling prompts
                </p>
              </div>

              {/* Quantity Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Number of Prompts
                </label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setPromptCount(5)}
                    className={`px-6 py-3 rounded-lg border-2 transition-all ${
                      promptCount === 5
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    5 Prompts
                  </button>
                  <button
                    onClick={() => setPromptCount(10)}
                    className={`px-6 py-3 rounded-lg border-2 transition-all ${
                      promptCount === 10
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    10 Prompts
                  </button>
                </div>
              </div>

              {/* Optional Conditions */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Camera Angle (Optional)
                  </label>
                  <input
                    type="text"
                    value={cameraAngle}
                    onChange={(e) => setCameraAngle(e.target.value)}
                    placeholder="e.g., low-angle, bird's eye view, close-up"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Lighting (Optional)
                  </label>
                  <input
                    type="text"
                    value={lighting}
                    onChange={(e) => setLighting(e.target.value)}
                    placeholder="e.g., golden hour, dramatic shadows, soft natural light"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Art Style (Optional)
                  </label>
                  <input
                    type="text"
                    value={artStyle}
                    onChange={(e) => setArtStyle(e.target.value)}
                    placeholder="e.g., cinematic, photorealistic, watercolor, digital art"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Additional Conditions (Optional)
                  </label>
                  <input
                    type="text"
                    value={additionalConditions}
                    onChange={(e) => setAdditionalConditions(e.target.value)}
                    placeholder="e.g., emotional depth, epic scale, fantasy elements"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Generate Button */}
              <div className="pt-4">
                <button
                  onClick={generateStorytellingPrompts}
                  disabled={!topic.trim() || isGenerating}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-semibold py-4 px-6 rounded-lg transition-colors text-lg"
                >
                  {isGenerating ? 'Generating Prompts...' : `Generate ${promptCount} Storytelling Prompts`}
                </button>
              </div>

              {/* Preview */}
              {topic.trim() && (
                <div className="bg-purple-50 rounded-lg p-4 mt-6">
                  <h3 className="font-semibold text-purple-900 mb-2">Preview Format:</h3>
                  <p className="text-sm text-purple-700 italic">
                    "Create a [landscape/square/portrait] {topic} story with [unique narrative elements], [composition], [supporting elements], [lighting], [depth of field] in [art style] style"
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Generating state
  if (step === 'generating') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Generating Storytelling Prompts</h2>
          <p className="text-gray-600">Creating {promptCount} unique prompts for "{topic}"...</p>
        </div>
      </div>
    )
  }

  // Results display
  return (
    <div className="min-h-screen bg-[#FFFBF8] p-6">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-800">AI Creative Studio</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={onBack}
              className="text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
            >
              Reference Images
            </button>
            <button className="text-purple-600 font-medium">
              Storytelling
            </button>
            <button 
              onClick={onBack}
              className="text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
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

      <div className="max-w-7xl mx-auto">
        {/* Header */}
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
              <h1 className="text-2xl font-bold text-gray-900">Generated Storytelling Prompts</h1>
              <p className="text-gray-600">Topic: "{topic}" • {results.length} prompts generated</p>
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
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Add Selected ({selectedImages.length})
              </button>
            )}
            <button
              onClick={addAllToGallery}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Add All
            </button>
          </div>
        </div>

        {/* User Tip */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="text-purple-600 text-xl">💡</div>
            <div>
              <p className="text-sm text-purple-800">
                <strong>Tip:</strong> Click any image to preview in full size with navigation. 
                Use <code className="bg-purple-100 px-1 rounded">Ctrl/Cmd + Click</code> to select multiple images for batch operations.
              </p>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-8">
          {results.map((result, index) => (
            <div key={result.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Prompt {index + 1} • {result.standardizedPrompt?.aspectRatio}
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-800 font-medium">
                    {result.prompt}
                  </p>
                  {result.standardizedPrompt && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3 text-xs text-gray-600">
                      <div><strong>Subject:</strong> {result.standardizedPrompt.subject}</div>
                      <div><strong>Lighting:</strong> {result.standardizedPrompt.lighting}</div>
                      <div><strong>Style:</strong> {result.standardizedPrompt.artStyle}</div>
                      <div><strong>Format:</strong> {result.standardizedPrompt.aspectRatio}</div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {result.images.map((image) => (
                  <div
                    key={image.id}
                    className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImages.find(img => img.id === image.id)
                        ? 'border-purple-500 ring-2 ring-purple-200'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={(e) => handleImageClick(image, e)}
                  >
                    <SafeImage
                      src={image.url}
                      alt={`Generated ${image.id}`}
                      className="w-full h-40 object-cover"
                    />
                    <div className={`absolute inset-0 bg-purple-600 bg-opacity-20 ${
                      selectedImages.find(img => img.id === image.id) ? 'opacity-100' : 'opacity-0'
                    } transition-opacity`}>
                      <div className="absolute top-2 right-2">
                        <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {image.format} • {image.reviewStatus}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Preview Modal */}
      <ImagePreview
        image={previewImage}
        images={allImages}
        onClose={() => setPreviewImage(null)}
        onNavigate={setPreviewImage}
        prompt={previewImage ? results.find(r => r.images.some(img => img.id === previewImage.id))?.prompt : undefined}
        showSelection={true}
        selectedImages={selectedImages}
        onToggleSelection={handleImageSelect}
        showReviewActions={false}
      />
    </div>
  )
}