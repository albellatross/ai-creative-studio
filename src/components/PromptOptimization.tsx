'use client'

import { useState } from 'react'
import { GeneratedItem, GeneratedImage, StandardizedPrompt, OptimizationInput, AspectRatio } from '@/types'
import { mockCopilotAPI } from '@/lib/copilot-api'
import ImagePreview from './ImagePreview'
import SafeImage from './SafeImage'

interface PromptOptimizationProps {
  onAddToGallery: (items: GeneratedItem[]) => void
  onBack: () => void
}

export default function PromptOptimization({ onAddToGallery, onBack }: PromptOptimizationProps) {
  const [inputPrompts, setInputPrompts] = useState('')
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [optimizedPrompts, setOptimizedPrompts] = useState<OptimizationInput[]>([])
  const [results, setResults] = useState<GeneratedItem[]>([])
  const [selectedImages, setSelectedImages] = useState<GeneratedImage[]>([])
  const [step, setStep] = useState<'input' | 'optimizing' | 'review' | 'generating' | 'results'>('input')
  const [previewImage, setPreviewImage] = useState<GeneratedImage | null>(null)

  const parseAndOptimizePrompts = async () => {
    if (!inputPrompts.trim()) return

    setIsOptimizing(true)
    setStep('optimizing')
    
    try {
      // Parse input prompts (split by lines)
      const promptLines = inputPrompts.trim().split('\n').filter(line => line.trim())
      
      // Use mock API to optimize prompts
      const { results } = await mockCopilotAPI.optimizePrompts(promptLines)
      
      // Convert to OptimizationInput format
      const optimized = results.map((result, i) => ({
        id: `opt_input_${Date.now()}_${i}`,
        originalPrompt: result.original,
        standardizedPrompt: result.standardized
      }))
      
      setOptimizedPrompts(optimized)
      setStep('review')
    } catch (error) {
      console.error('Error optimizing prompts:', error)
    } finally {
      setIsOptimizing(false)
    }
  }

  const convertToStandardizedFormat = (originalPrompt: string, index: number): StandardizedPrompt => {
    // Mock standardization logic - in real implementation, this would use AI to analyze and convert
    const aspectRatios: AspectRatio[] = ['landscape', 'square', 'portrait']
    const aspectRatio = aspectRatios[index % 3]
    
    // Extract or infer components from original prompt
    const subjects = [
      'serene mountain landscape with crystal clear lake',
      'bustling city street with neon lights',
      'ancient forest with towering trees',
      'futuristic space station in orbit',
      'cozy cottage garden in bloom',
      'dramatic ocean waves at sunset',
      'mystical cave with glowing crystals'
    ]
    
    const compositions = [
      'wide panoramic view with rule of thirds',
      'intimate close-up with shallow depth',
      'dramatic low-angle perspective',
      'balanced symmetrical composition',
      'dynamic diagonal arrangement',
      'overhead bird\'s eye view',
      'cinematic widescreen framing'
    ]
    
    const supportingElements = [
      'wildflowers, butterflies, distant mountains',
      'street vendors, pedestrians, architectural details',
      'moss-covered rocks, filtered sunlight, wildlife',
      'floating debris, distant planets, cosmic phenomena',
      'climbing roses, stone pathways, garden furniture',
      'seabirds, rocky coastline, dramatic clouds',
      'stalactites, underground pools, mineral formations'
    ]
    
    const lightingOptions = [
      'golden hour warm glow with soft shadows',
      'dramatic chiaroscuro with rim lighting',
      'ethereal backlight with atmospheric haze',
      'cool blue twilight with warm highlights',
      'bright daylight with clear contrast',
      'moody overcast with diffused light',
      'mystical aurora with color shifts'
    ]
    
    const artStyles = [
      'photorealistic landscape photography',
      'cinematic digital art with color grading',
      'impressionist painting style',
      'science fiction concept art',
      'watercolor illustration',
      'dramatic fine art photography',
      'fantasy digital painting'
    ]
    
    const subject = subjects[index % subjects.length]
    const composition = compositions[index % compositions.length]
    const supportingElement = supportingElements[index % supportingElements.length]
    const lighting = lightingOptions[index % lightingOptions.length]
    const depthOfField = 'sharp foreground with gradual background blur'
    const artStyle = artStyles[index % artStyles.length]
    
    return {
      aspectRatio: 'landscape' as const,
      subject: 'placeholder',
      composition: 'placeholder',
      supportingElements: 'placeholder',
      lighting: 'placeholder',
      depthOfField: 'placeholder',
      artStyle: 'placeholder',
      formattedPrompt: 'placeholder'
    }
  }

  const generateFromOptimizedPrompts = async () => {
    if (optimizedPrompts.length === 0) return

    setIsGenerating(true)
    setStep('generating')
    
    try {
      // Get optimization results with variants
      const promptLines = optimizedPrompts.map(opt => opt.originalPrompt)
      const { results } = await mockCopilotAPI.optimizePrompts(promptLines)
      
      // Generate images for each optimized prompt and its variants
      const resultsWithImages = await Promise.all(
        results.flatMap(async (result, i) => {
          // Generate for main optimized prompt
          const mainImages = await mockCopilotAPI.generateImagesFromPrompt(result.standardized, 3)
          const mainItem = {
            id: `opt-${Date.now()}-${i}-main`,
            prompt: result.standardized.formattedPrompt,
            standardizedPrompt: result.standardized,
            images: mainImages,
            timestamp: Date.now(),
            type: 'optimization' as const,
            originalPrompt: result.original,
            optimizedPrompt: result.standardized.formattedPrompt,
            conversationLinks: mainImages.map(img => img.conversationLink),
            variants: result.variants
          }
          
          // Generate for each variant
          const variantItems = await Promise.all(
            result.variants.map(async (variant, vIndex) => {
              const variantImages = await mockCopilotAPI.generateImagesFromPrompt(variant, 3)
              
              return {
                id: `opt-${Date.now()}-${i}-var-${vIndex}`,
                prompt: variant.formattedPrompt,
                standardizedPrompt: variant,
                images: variantImages,
                timestamp: Date.now(),
                type: 'optimization' as const,
                originalPrompt: result.original,
                optimizedPrompt: variant.formattedPrompt,
                conversationLinks: variantImages.map(img => img.conversationLink)
              }
            })
          )
          
          return [mainItem, ...variantItems]
        })
      )
      
      setResults(resultsWithImages.flat())
      setStep('results')
    } catch (error) {
      console.error('Error generating images:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateMockOptimizationResults = (): GeneratedItem[] => {
    return optimizedPrompts.flatMap((optimizedPrompt, promptIndex) => {
      // Generate 3 variations for each optimized prompt
      const variations: StandardizedPrompt[] = [
        optimizedPrompt.standardizedPrompt!, // Original optimized
        {
          ...optimizedPrompt.standardizedPrompt!,
          subject: optimizedPrompt.standardizedPrompt!.subject.replace(/\b\w+/, 'ethereal'),
          lighting: 'mystical moonlight with silver highlights'
        },
        {
          ...optimizedPrompt.standardizedPrompt!,
          aspectRatio: optimizedPrompt.standardizedPrompt!.aspectRatio === 'landscape' ? 'portrait' : 'landscape',
          composition: 'dynamic action scene with movement blur'
        }
      ]

      return variations.map((variation, varIndex) => ({
        id: `opt_result_${Date.now()}_${promptIndex}_${varIndex}`,
        type: 'optimization' as const,
        prompt: variation.formattedPrompt,
        standardizedPrompt: variation,
        originalPrompt: optimizedPrompt.originalPrompt,
        images: Array.from({length: Math.floor(Math.random() * 2) + 3}, (_, imgIndex) => ({
          id: `opt_img_${promptIndex}_${varIndex}_${imgIndex}`,
          url: `https://via.placeholder.com/400x400/F59E0B/ffffff?text=Opt+${promptIndex + 1}.${varIndex + 1}.${imgIndex + 1}`,
          format: variation.aspectRatio,
          conversationLink: `https://copilot.microsoft.com/chat/conversation_opt_${Date.now()}_${promptIndex}_${varIndex}_${imgIndex}`,
          generatedAt: Date.now(),
          reviewStatus: 'waiting' as const
        })),
        timestamp: Date.now(),
        conversationLinks: []
      }))
    })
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

  const resetOptimization = () => {
    setInputPrompts('')
    setOptimizedPrompts([])
    setResults([])
    setSelectedImages([])
    setStep('input')
  }

  const editOptimizedPrompt = (id: string, newPrompt: StandardizedPrompt) => {
    setOptimizedPrompts(prev => 
      prev.map(item => 
        item.id === id 
          ? { ...item, standardizedPrompt: newPrompt }
          : item
      )
    )
  }

  // Input UI
  if (step === 'input') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] p-6">
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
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
              <button 
                onClick={onBack}
                className="text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
              >
                Storytelling
              </button>
              <button className="text-orange-600 font-medium">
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
              <h1 className="text-3xl font-bold text-gray-900">Prompt Optimization</h1>
              <p className="text-gray-600 mt-2">Convert existing prompts to standardized format with variations</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="space-y-6">
              {/* Input Area */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Existing Prompts (One per line)
                </label>
                <textarea
                  value={inputPrompts}
                  onChange={(e) => setInputPrompts(e.target.value)}
                  placeholder={`Enter your existing prompts, one per line. For example:
Beautiful mountain landscape with lake
City street at night with neon lights
Ancient forest with magical atmosphere
Futuristic space station in orbit`}
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                />
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-gray-500">
                    Each line will be converted to standardized format with 3 variations
                  </p>
                  <span className="text-xs text-gray-400">
                    {inputPrompts.trim().split('\n').filter(line => line.trim()).length} prompts
                  </span>
                </div>
              </div>

              {/* Upload Option */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <div className="space-y-2">
                  <svg className="w-8 h-8 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-sm text-gray-600">Or paste prompts from clipboard</p>
                  <button
                    onClick={() => navigator.clipboard.readText().then(text => setInputPrompts(text))}
                    className="text-orange-600 hover:text-orange-700 text-sm font-medium"
                  >
                    Paste from Clipboard
                  </button>
                </div>
              </div>

              {/* Optimize Button */}
              <div className="pt-4">
                <button
                  onClick={parseAndOptimizePrompts}
                  disabled={!inputPrompts.trim() || isOptimizing}
                  className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-semibold py-4 px-6 rounded-lg transition-colors text-lg"
                >
                  {isOptimizing ? 'Optimizing Prompts...' : 'Optimize & Standardize Prompts'}
                </button>
              </div>

              {/* Format Preview */}
              <div className="bg-orange-50 rounded-lg p-4">
                <h3 className="font-semibold text-orange-900 mb-2">Standardized Format:</h3>
                <p className="text-sm text-orange-700 italic">
                  "Create a [aspect ratio] [subject description], [composition details], [supporting elements], [lighting effects], [depth of field] in [art style] style"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Optimizing state
  if (step === 'optimizing') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Optimizing Prompts</h2>
          <p className="text-gray-600">Converting to standardized format and creating variations...</p>
        </div>
      </div>
    )
  }

  // Review optimized prompts
  if (step === 'review') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] p-6">
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
                </svg>
              </div>
              <span className="text-lg font-semibold text-gray-800">AI Creative Studio</span>
            </div>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto">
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
                <h1 className="text-2xl font-bold text-gray-900">Review Optimized Prompts</h1>
                <p className="text-gray-600">{optimizedPrompts.length} prompts converted to standardized format</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={resetOptimization}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Start Over
              </button>
              <button
                onClick={generateFromOptimizedPrompts}
                disabled={isGenerating}
                className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold"
              >
                {isGenerating ? 'Generating...' : 'Generate Images'}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {optimizedPrompts.map((item, index) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="space-y-4">
                  {/* Original Prompt */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 mb-1">Original Prompt {index + 1}</h3>
                    <p className="text-gray-800 bg-gray-50 p-3 rounded-lg">{item.originalPrompt}</p>
                  </div>
                  
                  {/* Standardized Prompt */}
                  <div>
                    <h3 className="text-sm font-semibold text-orange-600 mb-1">Standardized Format</h3>
                    <p className="text-orange-800 bg-orange-50 p-3 rounded-lg font-medium">
                      {item.standardizedPrompt?.formattedPrompt}
                    </p>
                    
                    {/* Component Breakdown */}
                    {item.standardizedPrompt && (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mt-3 text-xs">
                        <div className="bg-white border rounded p-2">
                          <div className="font-semibold text-gray-700">Format</div>
                          <div className="text-gray-600">{item.standardizedPrompt.aspectRatio}</div>
                        </div>
                        <div className="bg-white border rounded p-2">
                          <div className="font-semibold text-gray-700">Subject</div>
                          <div className="text-gray-600 truncate" title={item.standardizedPrompt.subject}>
                            {item.standardizedPrompt.subject}
                          </div>
                        </div>
                        <div className="bg-white border rounded p-2">
                          <div className="font-semibold text-gray-700">Composition</div>
                          <div className="text-gray-600 truncate" title={item.standardizedPrompt.composition}>
                            {item.standardizedPrompt.composition}
                          </div>
                        </div>
                        <div className="bg-white border rounded p-2">
                          <div className="font-semibold text-gray-700">Elements</div>
                          <div className="text-gray-600 truncate" title={item.standardizedPrompt.supportingElements}>
                            {item.standardizedPrompt.supportingElements}
                          </div>
                        </div>
                        <div className="bg-white border rounded p-2">
                          <div className="font-semibold text-gray-700">Lighting</div>
                          <div className="text-gray-600 truncate" title={item.standardizedPrompt.lighting}>
                            {item.standardizedPrompt.lighting}
                          </div>
                        </div>
                        <div className="bg-white border rounded p-2">
                          <div className="font-semibold text-gray-700">Style</div>
                          <div className="text-gray-600 truncate" title={item.standardizedPrompt.artStyle}>
                            {item.standardizedPrompt.artStyle}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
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
          <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Generating Images</h2>
          <p className="text-gray-600">Creating variations and images from optimized prompts...</p>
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
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-800">AI Creative Studio</span>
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
              <h1 className="text-2xl font-bold text-gray-900">Optimization Results</h1>
              <p className="text-gray-600">{results.length} variations generated with images</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={resetOptimization}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              New Optimization
            </button>
            {selectedImages.length > 0 && (
              <button
                onClick={addSelectedToGallery}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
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
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="text-orange-600 text-xl">💡</div>
            <div>
              <p className="text-sm text-orange-800">
                <strong>Tip:</strong> Click any image to preview in full size with navigation. 
                Use <code className="bg-orange-100 px-1 rounded">Ctrl/Cmd + Click</code> to select multiple images for batch operations.
              </p>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-8">
          {results.map((result, index) => (
            <div key={result.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Variation {index + 1} • {result.standardizedPrompt?.aspectRatio}
                  </h3>
                  <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
                    OPTIMIZED
                  </span>
                </div>
                
                {/* Original vs Optimized */}
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 mb-1">Original:</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                      {result.originalPrompt}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-orange-600 mb-1">Standardized:</h4>
                    <p className="text-sm text-orange-800 bg-orange-50 p-2 rounded">
                      {result.prompt}
                    </p>
                  </div>
                </div>
                
                {/* Component Details */}
                {result.standardizedPrompt && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-600">
                    <div><strong>Subject:</strong> {result.standardizedPrompt.subject}</div>
                    <div><strong>Lighting:</strong> {result.standardizedPrompt.lighting}</div>
                    <div><strong>Style:</strong> {result.standardizedPrompt.artStyle}</div>
                    <div><strong>Format:</strong> {result.standardizedPrompt.aspectRatio}</div>
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {result.images.map((image) => (
                  <div
                    key={image.id}
                    className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImages.find(img => img.id === image.id)
                        ? 'border-orange-500 ring-2 ring-orange-200'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={(e) => handleImageClick(image, e)}
                  >
                    <SafeImage
                      src={image.url}
                      alt={`Generated ${image.id}`}
                      className="w-full h-40 object-cover"
                    />
                    <div className={`absolute inset-0 bg-orange-600 bg-opacity-20 ${
                      selectedImages.find(img => img.id === image.id) ? 'opacity-100' : 'opacity-0'
                    } transition-opacity`}>
                      <div className="absolute top-2 right-2">
                        <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center">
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
        originalPrompt={previewImage ? results.find(r => r.images.some(img => img.id === previewImage.id))?.originalPrompt : undefined}
        showSelection={true}
        selectedImages={selectedImages}
        onToggleSelection={handleImageSelect}
        showReviewActions={false}
      />
    </div>
  )
}
