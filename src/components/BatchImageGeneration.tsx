'use client'

import { useState, useRef } from 'react'
import { GeneratedItem, GeneratedImage, StandardizedPrompt, AspectRatio } from '@/types'
import { mockCopilotAPI } from '@/lib/copilot-api'
import ImagePreview from './ImagePreview'
import SafeImage from './SafeImage'

interface BatchImageGenerationProps {
  onAddToGallery: (items: GeneratedItem[]) => void
  onBack: () => void
}

export default function BatchImageGeneration({ onAddToGallery, onBack }: BatchImageGenerationProps) {
  const [referenceImage, setReferenceImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<GeneratedItem[]>([])
  const [selectedImages, setSelectedImages] = useState<GeneratedImage[]>([])
  const [step, setStep] = useState<'upload' | 'analyzing' | 'generating' | 'results'>('upload')
  const [analysisResult, setAnalysisResult] = useState<StandardizedPrompt | null>(null)
  const [previewImage, setPreviewImage] = useState<GeneratedImage | null>(null)
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setReferenceImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleImagePaste = (event: React.ClipboardEvent) => {
    const items = event.clipboardData?.items
    if (items) {
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile()
          if (file) {
            const reader = new FileReader()
            reader.onload = (e) => {
              setReferenceImage(e.target?.result as string)
            }
            reader.readAsDataURL(file)
          }
          break
        }
      }
    }
  }

  // Analyze the uploaded image and generate standardized prompt
  const analyzeImage = async () => {
    if (!referenceImage) return

    setIsAnalyzing(true)
    setStep('analyzing')
    
    try {
      // Create a mock file object for the API
      const dataUrl = referenceImage
      const base64 = dataUrl.split(',')[1]
      const byteCharacters = atob(base64)
      const byteNumbers = new Array(byteCharacters.length)
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i)
      }
      const byteArray = new Uint8Array(byteNumbers)
      const file = new File([byteArray], 'reference-image.jpg', { type: 'image/jpeg' })

      // Use mock API to analyze the image
      const analysisData = await mockCopilotAPI.analyzeReferenceImage(file)
      
      setAnalysisResult(analysisData.standardizedPrompt)
      setStep('upload') // Return to upload view to show analysis
    } catch (error) {
      console.error('Error analyzing image:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  // Generate images based on the analysis and variations
  const generateFromAnalysis = async () => {
    if (!referenceImage || !analysisResult) return

    setIsGenerating(true)
    setStep('generating')
    
    try {
      // Get the analysis data with variations from the API
      const dataUrl = referenceImage
      const base64 = dataUrl.split(',')[1]
      const byteCharacters = atob(base64)
      const byteNumbers = new Array(byteCharacters.length)
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i)
      }
      const byteArray = new Uint8Array(byteNumbers)
      const file = new File([byteArray], 'reference-image.jpg', { type: 'image/jpeg' })

      const analysisData = await mockCopilotAPI.analyzeReferenceImage(file)
      
      // Generate images for the main prompt and all variations
      const allPrompts = [analysisData.standardizedPrompt, ...analysisData.variations]
      
      const resultsWithImages = await Promise.all(
        allPrompts.map(async (prompt, i) => {
          const images = await mockCopilotAPI.generateImagesFromPrompt(prompt, 3)
          
          return {
            id: `ref-${Date.now()}-${i}`,
            prompt: prompt.formattedPrompt,
            standardizedPrompt: prompt,
            images,
            timestamp: Date.now(),
            type: 'reference-based' as const,
            referenceImage: referenceImage,
            conversationLinks: images.map(img => img.conversationLink),
            ...(i === 0 && { variations: analysisData.variations })
          }
        })
      )
      
      setResults(resultsWithImages)
      setStep('results')
    } catch (error) {
      console.error('Error generating images:', error)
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
    setReferenceImage(null)
    setAnalysisResult(null)
    setResults([])
    setSelectedImages([])
    setStep('upload')
  }

  // Upload/Input UI
  if (step === 'upload') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] p-6">
        {/* Top navigation menu */}
        <nav className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
                </svg>
              </div>
              <span className="text-lg font-semibold text-gray-800">AI Creative Studio</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button className="text-blue-600 font-medium">
                Reference Images
              </button>
              <button 
                onClick={onBack}
                className="text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
              >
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
                <h1 className="text-2xl font-bold text-gray-900">Reference-Based Image Generation</h1>
                <p className="text-gray-600">Upload an image to generate new variations with AI</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Reference Image</h3>
              <p className="text-gray-600 mb-6">Upload or paste an image to generate AI variations</p>
              
              <div className="space-y-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
                >
                  Choose File
                </button>
                
                <div
                  className="border-2 border-dashed border-gray-200 rounded-lg p-6 bg-gray-50"
                  onPaste={handleImagePaste}
                  tabIndex={0}
                >
                  <p className="text-sm text-gray-500">Or paste an image here (Ctrl+V / Cmd+V)</p>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>

          {referenceImage && (
            <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Reference Image</h3>
              <div className="flex items-start gap-6">
                <SafeImage
                  src={referenceImage}
                  alt="Reference"
                  className="w-48 h-48 object-cover rounded-lg border shadow-sm"
                />
                <div className="flex-1">
                  <p className="text-gray-600 mb-6">
                    {!analysisResult 
                      ? "AI will analyze this image and generate:"
                      : "Analysis complete! Ready to generate images:"
                    }
                  </p>
                  {analysisResult && (
                    <div className="bg-white/50 rounded-lg p-4 mb-6 text-sm">
                      <h3 className="font-semibold text-gray-900 mb-2">Analyzed Prompt:</h3>
                      <p className="text-gray-700 italic mb-3">"{analysisResult.formattedPrompt}"</p>
                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                        <div><strong>Format:</strong> {analysisResult.aspectRatio}</div>
                        <div><strong>Subject:</strong> {analysisResult.subject}</div>
                        <div><strong>Lighting:</strong> {analysisResult.lighting}</div>
                        <div><strong>Style:</strong> {analysisResult.artStyle}</div>
                      </div>
                    </div>
                  )}
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    <li className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${analysisResult ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                      {analysisResult ? '✓ ' : ''}Standardized prompt from image analysis
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      3 variations with different subjects/elements
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      3-5 high-quality images per variation
                    </li>
                  </ul>
                  <div className="flex gap-4">
                    {!analysisResult ? (
                      <button
                        onClick={analyzeImage}
                        disabled={isAnalyzing}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors disabled:opacity-50"
                      >
                        {isAnalyzing ? 'Analyzing...' : 'Analyze Image'}
                      </button>
                    ) : (
                      <button
                        onClick={generateFromAnalysis}
                        disabled={isGenerating}
                        className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg transition-colors disabled:opacity-50"
                      >
                        {isGenerating ? 'Generating...' : 'Generate Images'}
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setReferenceImage(null)
                        setAnalysisResult(null)
                        setStep('upload')
                      }}
                      className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (step === 'analyzing') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Analyzing Your Reference Image</h2>
          <p className="text-gray-600">Extracting composition, lighting, and artistic elements...</p>
        </div>
      </div>
    )
  }

  if (step === 'generating') {
    return (
      <div className="min-h-screen bg-[#FFFBF8] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Generating Images</h2>
          <p className="text-gray-600">Creating variations based on analyzed prompt...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFBF8] p-6">
      {/* Top navigation menu */}
      <nav className="container mx-auto px-6 py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-800">AI Creative Studio</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-blue-600 font-medium">
              Reference Images
            </button>
            <button 
              onClick={onBack}
              className="text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
            >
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
              <h1 className="text-2xl font-bold text-gray-900">Generated Images</h1>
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
              Add All
            </button>
          </div>
        </div>

        {/* User Tip */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="text-blue-600 text-xl">💡</div>
            <div>
              <p className="text-sm text-blue-800">
                <strong>Tip:</strong> Click any image to preview in full size with navigation. 
                Use <code className="bg-blue-100 px-1 rounded">Ctrl/Cmd + Click</code> to select multiple images for batch operations.
              </p>
            </div>
          </div>
        </div>

        {referenceImage && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reference Image</h3>
            <SafeImage
              src={referenceImage}
              alt="Reference"
              className="w-32 h-32 object-cover rounded-lg border shadow-sm"
            />
          </div>
        )}

        <div className="space-y-8">
          {results.map((result, index) => (
            <div key={result.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Variation {index + 1}
                </h3>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  <strong>Prompt:</strong> {result.prompt}
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {result.images.map((image) => (
                  <div
                    key={image.id}
                    className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImages.find(img => img.id === image.id)
                        ? 'border-blue-500 ring-2 ring-blue-200'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={(e) => handleImageClick(image, e)}
                  >
                    <SafeImage
                      src={image.url}
                      alt={`Generated ${image.id}`}
                      className="w-full h-40 object-cover"
                    />
                    <div className={`absolute inset-0 bg-blue-600 bg-opacity-20 ${
                      selectedImages.find(img => img.id === image.id) ? 'opacity-100' : 'opacity-0'
                    } transition-opacity`}>
                      <div className="absolute top-2 right-2">
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {image.format}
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
