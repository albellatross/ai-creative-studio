'use client'

import { useState, useRef } from 'react'
import { GeneratedItem } from '@/types'

interface BatchImageGenerationProps {
  onAddToGallery: (items: GeneratedItem[]) => void
  onBack: () => void
}

export default function BatchImageGeneration({ onAddToGallery, onBack }: BatchImageGenerationProps) {
  const [referenceImage, setReferenceImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<GeneratedItem[]>([])
  const [selectedImages, setSelectedImages] = useState<any[]>([])
  const [step, setStep] = useState<'upload' | 'generating' | 'results'>('upload')
  const [generatedPrompts, setGeneratedPrompts] = useState<string[]>([])
  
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

  const analyzeAndGenerate = async () => {
    if (!referenceImage) return

    setIsGenerating(true)
    setStep('generating')
    
    try {
      // Step 1: Analyze the reference image to create standardized prompt
      const analysisResponse = await fetch('/api/analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: referenceImage })
      })
      
      const analysis = await analysisResponse.json()
      
      // Generate standardized prompt format
      const basePrompt = `Create a ${analysis.format || 'landscape'} ${analysis.composition || 'image with balanced composition'} ${analysis.lighting || 'with natural lighting'} ${analysis.style || 'in realistic style'}`
      
      // Generate 3 variations with different subjects/elements
      const promptVariations = [
        basePrompt, // Original standardized
        basePrompt.replace(analysis.mainSubject || 'subject', analysis.altSubject1 || 'alternative subject'),
        basePrompt.replace(analysis.mainSubject || 'subject', analysis.altSubject2 || 'different subject'),
        `${basePrompt} with storytelling elements and narrative composition`
      ]
      
      setGeneratedPrompts(promptVariations)
      
      // Step 2: Generate 3-5 images for each prompt variation
      const imagePromises = []
      
      for (let i = 0; i < promptVariations.length; i++) {
        const prompt = promptVariations[i]
        
        // Generate 3-5 images per prompt
        for (let j = 0; j < Math.floor(Math.random() * 3) + 3; j++) {
          imagePromises.push(
            fetch('/api/generate-image', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ 
                prompt: prompt,
                referenceImage: referenceImage,
                variation: `${i}_${j}`
              })
            })
            .then(res => res.json())
            .then(data => ({
              id: `ref_gen_${Date.now()}_${i}_${j}`,
              type: 'reference-based' as const,
              prompt: prompt,
              originalPrompt: basePrompt,
              referenceImage: referenceImage,
              images: data.images || [{
                id: `img_${Date.now()}_${i}_${j}`,
                url: `https://via.placeholder.com/400x400/6366f1/ffffff?text=Generated+${i + 1}.${j + 1}`,
                format: analysis.format || 'square',
                conversationLink: `https://copilot.microsoft.com/chat/conversation_${Date.now()}`
              }],
              timestamp: new Date().toISOString(),
              variations: i
            }))
          )
        }
      }
      
      const generatedItems = await Promise.all(imagePromises)
      setResults(generatedItems)
      setStep('results')
      
    } catch (error) {
      console.error('Error generating images:', error)
      // Fallback with mock data
      const mockResults = generateMockResults()
      setResults(mockResults)
      setStep('results')
    } finally {
      setIsGenerating(false)
    }
  }

  const generateMockResults = () => {
    const mockPrompts = [
      "Create a landscape serene mountain lake with reflection, golden hour lighting, misty atmosphere in photorealistic style",
      "Create a landscape peaceful forest stream with rocks, soft natural lighting, depth of field in artistic style", 
      "Create a square cozy cabin by the water with warm lighting, sunset glow, cinematic composition in painterly style",
      "Create a portrait majestic eagle in flight with dramatic lighting, storytelling elements, dynamic composition in realistic style"
    ]
    
    return mockPrompts.map((prompt, i) => ({
      id: `mock_ref_${Date.now()}_${i}`,
      type: 'reference-based' as const,
      prompt: prompt,
      originalPrompt: mockPrompts[0],
      referenceImage: referenceImage!,
      images: Array.from({length: Math.floor(Math.random() * 3) + 3}, (_, j) => ({
        id: `mock_img_${i}_${j}`,
        url: `https://via.placeholder.com/400x400/6366f1/ffffff?text=Generated+${i + 1}.${j + 1}`,
        format: i === 0 || i === 1 ? 'landscape' : i === 2 ? 'square' : 'portrait',
        conversationLink: `https://copilot.microsoft.com/chat/conversation_mock_${Date.now()}`
      })),
      timestamp: new Date().toISOString(),
      variations: i
    }))
  }
            timestamp: Date.now()
          }))
        )
      }

      const batchResults = await Promise.all(imagePromises)
      
      // Combine all images from all results
      const combinedResult = {
        id: `batch_combined_${Date.now()}`,
        type: 'batch' as const,
        prompt: prompt,
        images: batchResults.flatMap(result => result.images),
        timestamp: Date.now()
      }

      setResults([combinedResult])
      
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const addSelectedToGallery = () => {
    if (selectedImages.length > 0 && results.length > 0) {
      const selectedResult = {
        ...results[0],
        images: selectedImages
      }
      onAddToGallery([selectedResult])
      setSelectedImages([])
    }
  }

  const resetGeneration = () => {
    setPrompt('')
    setResults([])
  }

  return (
    <div className="min-h-screen" style={{backgroundColor: '#FFFBF8'}}>
      <div className="max-w-7xl mx-auto p-6 md:p-8">
        {/* Header Navigation */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="bg-white/70 hover:bg-white transition-colors px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl border border-white/50 mr-6"
          >
            <span className="flex items-center gap-2 text-gray-700 font-medium">
              ← 返回首页
            </span>
          </button>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">
              批量图像生成
            </h1>
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
              <span className="text-white text-sm">✨</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-800">创作提示词</h2>
          </div>
          
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="输入您的创意提示词，例如：阳光透过云层洒在雪山之巅，金色光辉映照着晶莹雪花..."
            className="w-full h-32 resize-none border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />
          
          {/* Input hints and button */}
          <div className="flex justify-between items-center mt-6">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                <span className="text-white text-xs">i</span>
              </div>
              <span>将智能生成3-5张不同风格的图像</span>
            </div>
            
            <button
              onClick={generateImages}
              disabled={!prompt.trim() || isGenerating}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isGenerating ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  正在生成...
                </span>
              ) : (
                '🎨 开始生成'
              )}
            </button>
          </div>
        </div>

        {/* Generation Results Area */}
        {results.length > 0 && (
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                  <span className="text-white text-sm">🖼️</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800">生成结果</h2>
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                  {results[0]?.images?.length || 0} 张图像
                </span>
              </div>
              
              <button
                onClick={addSelectedToGallery}
                disabled={selectedImages.length === 0}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-xl font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center gap-2">
                  📁 添加到画廊 ({selectedImages.length})
                </span>
              </button>
            </div>
            
            {results.map((item: any) => (
              <div key={item.id} className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <span className="text-white text-lg">🎨</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{item.prompt}</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {item.images?.map((image: any) => (
                    <div key={image.id} className="relative group cursor-pointer">
                      <div className={`relative ${
                        image.format === 'portrait' ? 'aspect-[3/4]' :
                        image.format === 'square' ? 'aspect-square' :
                        'aspect-[4/3]'
                      } rounded-xl overflow-hidden bg-gray-100`}>
                        <img
                          src={image.url}
                          alt={`Generated ${image.format}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 rounded-xl flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center space-y-2">
                            <button
                              onClick={() => {
                                const newSelected = [...selectedImages];
                                const index = newSelected.findIndex(selected => selected.id === image.id);
                                if (index > -1) {
                                  newSelected.splice(index, 1);
                                } else {
                                  newSelected.push(image);
                                }
                                setSelectedImages(newSelected);
                              }}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                selectedImages.some((selected: any) => selected.id === image.id)
                                  ? 'bg-green-500 hover:bg-green-600 text-white'
                                  : 'bg-white hover:bg-gray-100 text-gray-700'
                              }`}
                            >
                              {selectedImages.some((selected: any) => selected.id === image.id) ? '✓ 已选择' : '+ 选择'}
                            </button>
                            <a
                              href={image.conversationLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-medium transition-colors block"
                            >
                              查看对话
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
