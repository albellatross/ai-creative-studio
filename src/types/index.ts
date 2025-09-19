// Review Status Types
export type ReviewStatus = 'waiting' | 'under-review' | 'approved'

// Image Aspect Ratios
export type AspectRatio = 'landscape' | 'square' | 'portrait'

export interface GeneratedImage {
  id: string
  url: string
  conversationLink: string
  format: AspectRatio
  reviewStatus?: ReviewStatus
  selected?: boolean
  generatedAt: number
}

export interface StandardizedPrompt {
  aspectRatio: AspectRatio
  subject: string
  composition: string
  supportingElements: string
  lighting: string
  depthOfField: string
  artStyle: string
  formattedPrompt: string
}

export interface GeneratedItem {
  id: string
  prompt: string
  standardizedPrompt?: StandardizedPrompt
  images: GeneratedImage[]
  timestamp: number
  type: 'batch' | 'storytelling' | 'optimization' | 'reference-based'
  referenceImage?: string
  originalPrompt?: string
  variations?: StandardizedPrompt[]
  topic?: string
  additionalConditions?: string
  optimizedPrompt?: string
  conversationLinks: string[]
}

export interface StorytellingPrompt {
  id: string
  prompt: string
  standardizedPrompt: StandardizedPrompt
  variations: StandardizedPrompt[]
}

export interface OptimizationInput {
  id: string
  originalPrompt: string
  standardizedPrompt?: StandardizedPrompt
}

export interface OptimizationResult {
  original: string
  standardized: StandardizedPrompt
  variants: StandardizedPrompt[]
  images: GeneratedImage[]
  conversationLinks: string[]
}

export interface GenerationSettings {
  imageCount: number
  promptCount?: number
  topic?: string
  additionalConditions?: string
  cameraAngle?: string
  lighting?: string
  artStyle?: string
}

export interface GalleryFilter {
  type: 'all' | 'batch' | 'storytelling' | 'optimization' | 'reference-based'
  reviewStatus: 'all' | ReviewStatus
  aspectRatio: 'all' | AspectRatio
}

export interface ExportData {
  images: GeneratedImage[]
  conversationLinks: string[]
  prompts: string[]
  exportDate: number
}
