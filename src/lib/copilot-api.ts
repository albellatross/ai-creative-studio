import { GeneratedImage, GeneratedItem, AspectRatio, ReviewStatus, StandardizedPrompt } from '@/types'

// Mock image URLs from Unsplash for different categories
const MOCK_IMAGE_URLS = {
  landscape: [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1418489098061-ce87b5dc3aee?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1482685945432-29a7abf2f466?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&h=600&fit=crop'
  ],
  square: [
    'https://images.unsplash.com/photo-1495344517868-8ebaf0a2044a?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1578499313069-29f07cb8f434?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=600&h=600&fit=crop'
  ],
  portrait: [
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1606122017369-696ffb2c9ddf?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop'
  ]
}

// Mock conversation links
const MOCK_CONVERSATION_LINKS = [
  'https://github.com/copilot/conversations/abc123',
  'https://github.com/copilot/conversations/def456',  
  'https://github.com/copilot/conversations/ghi789',
  'https://github.com/copilot/conversations/jkl012',
  'https://github.com/copilot/conversations/mno345',
  'https://github.com/copilot/conversations/pqr678',
  'https://github.com/copilot/conversations/stu901',
  'https://github.com/copilot/conversations/vwx234'
]

// Mock prompts for different categories
const MOCK_PROMPTS = {
  reference: [
    'A serene mountain landscape with snow-capped peaks reflected in a crystal-clear alpine lake',
    'Vibrant autumn forest with golden maple leaves falling gently in the morning light',
    'Modern minimalist architecture with clean lines and large glass windows'
  ],
  storytelling: [
    'A mystical forest where ancient trees whisper secrets to travelers',
    'Cyberpunk cityscape with neon lights reflecting on wet streets at midnight',
    'Underwater coral reef teeming with colorful marine life and hidden treasures',
    'Victorian steampunk inventor\'s workshop filled with brass gears and mysterious contraptions',
    'Floating islands in the sky connected by ethereal bridges of light'
  ],
  optimization: [
    'Professional headshot with dramatic lighting and shallow depth of field',
    'Product photography of luxury watch on marble surface with studio lighting',
    'Food photography of gourmet pasta dish with natural window lighting'
  ]
}

// Helper function to get random items from array
function getRandomItems<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

// Helper function to generate random conversation link
function generateRandomConversationLink(): string {
  const randomId = Math.random().toString(36).substr(2, 9)
  return `https://github.com/copilot/conversations/${randomId}`
}

// Helper function to generate standardized prompt
function generateStandardizedPrompt(basePrompt: string, aspectRatio: AspectRatio): StandardizedPrompt {
  const subjects = [
    'serene mountain landscape with crystal-clear lake reflecting snow-capped peaks',
    'confident portrait of a person with gentle smile and thoughtful expression',
    'majestic eagle soaring through cloudy skies with wings fully extended',
    'cozy wooden cabin nestled among tall pine trees in peaceful setting',
    'bustling city street scene with people walking and vibrant storefronts',
    'delicate wildflower meadow with butterflies dancing in warm breeze',
    'dramatic ocean waves crashing against rocky coastline during storm',
    'ancient forest path winding through moss-covered trees and filtered sunlight'
  ]
  
  const compositions = [
    'centered with balanced symmetrical arrangement',
    'positioned using rule of thirds for dynamic balance',
    'off-center placement creating visual tension and movement',
    'diagonal composition leading the eye through the scene',
    'foreground-background layering with depth progression',
    'wide panoramic view encompassing the entire scene',
    'intimate close-up focus on essential details',
    'overhead perspective providing comprehensive view'
  ]
  
  const supportingElements = [
    'distant mountains, scattered wildflowers, gentle ripples on water surface',
    'soft window lighting, comfortable interior furnishings, warm color palette',
    'thermal currents, dramatic cloud formations, expansive sky backdrop',
    'stone pathway, garden furniture, climbing ivy on walls',
    'architectural details, street vendors, decorative urban elements',
    'morning dew drops, colorful blooms, natural grass textures',
    'sea spray, dramatic cliff faces, stormy atmospheric conditions',
    'fallen logs, mushroom clusters, dappled light patterns'
  ]
  
  const lightingEffects = [
    'soft golden hour lighting with warm shadows and gentle highlights',
    'dramatic chiaroscuro with strong directional light and deep shadows',
    'ethereal backlight creating rim lighting and atmospheric haze',
    'cool blue moonlight with silver highlights and mysterious ambiance',
    'bright natural daylight with clear contrast and vivid colors',
    'warm interior lighting with cozy amber tones and soft shadows',
    'stormy overcast lighting with muted colors and dramatic mood',
    'mystical filtered light through canopy with magical quality'
  ]
  
  const depthOfFields = [
    'shallow depth of field emphasizing subject with dreamy background blur',
    'deep focus maintaining sharpness throughout the entire scene',
    'medium depth with sharp foreground transitioning to soft background',
    'selective focus highlighting key elements while softening distractions',
    'hyperfocal distance ensuring maximum scene clarity',
    'bokeh effect creating artistic background separation',
    'tilt-shift perspective with strategic focus plane',
    'graduated focus from sharp foreground to distant soft elements'
  ]
  
  const artStyles = [
    'photorealistic style with natural colors and authentic details',
    'cinematic photography with dramatic lighting and composition',
    'artistic digital painting with painterly brushwork and textures',
    'documentary photography capturing authentic moments',
    'fine art photography with creative interpretation',
    'landscape photography emphasizing natural beauty',
    'portrait photography with professional studio quality',
    'conceptual art with creative visual storytelling'
  ]
  
  const randomIndex = Math.floor(Math.random() * subjects.length)
  const subject = subjects[randomIndex]
  const composition = compositions[randomIndex % compositions.length]
  const supportingElement = supportingElements[randomIndex % supportingElements.length]
  const lighting = lightingEffects[randomIndex % lightingEffects.length]
  const depthOfField = depthOfFields[randomIndex % depthOfFields.length]
  const artStyle = artStyles[randomIndex % artStyles.length]
  
  // Create the formatted prompt using the correct format
  const formattedPrompt = `Create a ${aspectRatio} ${subject}, ${composition}, ${supportingElement}, ${lighting}, ${depthOfField} in ${artStyle}`
  
  return {
    aspectRatio,
    subject,
    composition,
    supportingElements: supportingElement,
    lighting,
    depthOfField,
    artStyle,
    formattedPrompt
  }
}

// Track used images to avoid duplicates
let usedImageIndices: { [key in AspectRatio]: Set<number> } = {
  landscape: new Set(),
  square: new Set(),
  portrait: new Set()
}

// Reset used images when we've used all available images for an aspect ratio
function resetUsedImagesIfNeeded(aspectRatio: AspectRatio) {
  const availableCount = MOCK_IMAGE_URLS[aspectRatio].length
  if (usedImageIndices[aspectRatio].size >= availableCount) {
    usedImageIndices[aspectRatio].clear()
  }
}

// Generate mock images for a given aspect ratio without duplicates
function generateMockImages(count: number, aspectRatio: AspectRatio): GeneratedImage[] {
  const urls = MOCK_IMAGE_URLS[aspectRatio]
  const statuses: ReviewStatus[] = ['waiting', 'under-review', 'approved']
  const images: GeneratedImage[] = []
  
  for (let i = 0; i < count; i++) {
    resetUsedImagesIfNeeded(aspectRatio)
    
    // Find an unused image index
    let imageIndex: number
    let attempts = 0
    do {
      imageIndex = Math.floor(Math.random() * urls.length)
      attempts++
      // Prevent infinite loop - if we've tried too many times, reset and use any index
      if (attempts > urls.length * 2) {
        usedImageIndices[aspectRatio].clear()
        break
      }
    } while (usedImageIndices[aspectRatio].has(imageIndex))
    
    usedImageIndices[aspectRatio].add(imageIndex)
    
    images.push({
      id: `img-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      url: urls[imageIndex],
      conversationLink: MOCK_CONVERSATION_LINKS[i % MOCK_CONVERSATION_LINKS.length],
      format: aspectRatio,
      reviewStatus: statuses[Math.floor(Math.random() * statuses.length)],
      selected: Math.random() > 0.7,
      generatedAt: Date.now() - Math.random() * 86400000 * 7 // Random time in last 7 days
    })
  }
  
  return images
}

// Mock API functions
export const mockCopilotAPI = {
  // Analyze reference image and generate prompts
  async analyzeReferenceImage(imageFile: File): Promise<{
    analysis: string
    standardizedPrompt: StandardizedPrompt
    variations: StandardizedPrompt[]
  }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const aspectRatio: AspectRatio = imageFile.name.includes('portrait') ? 'portrait' : 
                                   imageFile.name.includes('square') ? 'square' : 'landscape'
    
    // Generate detailed reference-based analysis
    const referenceSubjects = [
      'serene mountain landscape with crystal-clear alpine lake perfectly reflecting snow-capped peaks',
      'professional portrait subject with confident expression and natural relaxed posture',
      'majestic ancient oak tree standing solitary in golden meadow with spreading branches',
      'modern architectural building with clean geometric lines and contemporary glass facade',
      'dramatic ocean coastline with powerful waves crashing against weathered rocky cliffs',
      'cozy rustic cabin nestled among towering pine trees with warm inviting glow',
      'vibrant flower garden in full bloom with colorful petals and busy pollinating insects',
      'urban street scene with authentic daily life and diverse architectural character'
    ]
    
    const referenceCompositions = [
      'rule of thirds placement creating natural balance with horizon line in lower third',
      'centered symmetrical composition with perfect mirror reflection enhancing tranquility',
      'dramatic diagonal leading lines drawing viewer\'s eye through the entire scene',
      'intimate close-up framing highlighting intricate details and authentic textures',
      'wide panoramic perspective capturing the full grandeur and environmental context',
      'dynamic low-angle view emphasizing subject prominence against expansive sky backdrop',
      'layered foreground-background arrangement creating impressive depth and dimension',
      'asymmetrical balance with main subject offset against complementary negative space'
    ]
    
    const referenceSupportingElements = [
      'distant mountain ridges, scattered alpine wildflowers, gentle ripples on water surface',
      'soft window lighting, elegant interior furnishings, subtle background textures',
      'meadow grasses, wildflower clusters, filtered sunlight creating dappled patterns',
      'surrounding urban landscape, careful landscaping, complementary architectural details',
      'sea spray effects, coastal vegetation, dramatic cloud formations in stormy sky',
      'natural stone pathways, garden furniture, climbing ivy and seasonal foliage',
      'morning dew drops, butterfly visitors, natural grass textures and earth tones',
      'street furniture, authentic signage, pedestrian activity and genuine urban atmosphere'
    ]
    
    const referenceLighting = [
      'golden hour natural lighting with warm amber tones and long gentle shadows',
      'soft diffused window light with even illumination and flattering skin tones',
      'dramatic side lighting with strong directional shadows and rim light definition',
      'bright natural daylight with crisp contrast and accurate color representation',
      'moody overcast lighting with muted tones and atmospheric depth',
      'warm interior lighting with cozy amber glow and inviting atmosphere',
      'ethereal backlight creating magical rim lighting and atmospheric haze effects',
      'urban ambient lighting with mixed sources creating authentic environmental mood'
    ]
    
    const random = Math.floor(Math.random() * referenceSubjects.length)
    const subject = referenceSubjects[random]
    const composition = referenceCompositions[random]
    const supportingElements = referenceSupportingElements[random]
    const lighting = referenceLighting[random]
    
    const depthOfField = aspectRatio === 'portrait' 
      ? 'shallow depth of field with precise subject focus and smooth background separation'
      : 'deep focus maintaining sharpness throughout scene for maximum environmental detail'
    
    const artStyle = aspectRatio === 'portrait'
      ? 'professional portrait photography with studio-quality lighting and natural retouching'
      : 'landscape photography emphasizing natural beauty and environmental authenticity'
    
    const analysisText = `Image analysis complete: This ${aspectRatio} composition features ${
      aspectRatio === 'portrait' ? 'portrait-focused framing with' : 'environmental emphasis with'
    } ${lighting.split(' ')[0]} lighting conditions. The composition utilizes ${
      composition.split(' ')[0]
    } arrangement creating ${Math.random() > 0.5 ? 'dynamic visual interest' : 'harmonious balance'}.`
    
    const mainPrompt = `Create a ${aspectRatio} ${subject}, ${composition}, ${supportingElements}, ${lighting}, ${depthOfField} in ${artStyle}`
    
    const standardizedPrompt: StandardizedPrompt = {
      aspectRatio,
      subject,
      composition,
      supportingElements,
      lighting,
      depthOfField,
      artStyle,
      formattedPrompt: mainPrompt
    }
    
    // Generate 3 variations with different aspects
    const variations: StandardizedPrompt[] = [
      {
        aspectRatio,
        subject: 'peaceful forest stream with clear flowing water over smooth river stones',
        composition: 'dynamic diagonal composition following the natural water flow through scene',
        supportingElements: 'moss-covered boulders, overhanging tree branches, scattered autumn leaves',
        lighting: 'soft filtered forest light with dappled patterns and gentle shadows',
        depthOfField,
        artStyle: 'nature photography with emphasis on tranquil water movement',
        formattedPrompt: `Create a ${aspectRatio} peaceful forest stream with clear flowing water over smooth river stones, dynamic diagonal composition following the natural water flow through scene, moss-covered boulders, overhanging tree branches, scattered autumn leaves, soft filtered forest light with dappled patterns and gentle shadows, ${depthOfField} in nature photography with emphasis on tranquil water movement`
      },
      {
        aspectRatio: aspectRatio === 'landscape' ? 'square' : aspectRatio === 'square' ? 'portrait' : 'landscape',
        subject: 'majestic ancient oak tree standing solitary in golden meadow with spreading canopy',
        composition: 'centered symmetrical arrangement with tree as dominant focal point',
        supportingElements: 'wildflower patches, rolling hills in distance, puffy white clouds',
        lighting: 'dramatic side lighting with strong directional shadows and rim light definition',
        depthOfField: 'medium depth with sharp tree details transitioning to soft background meadow',
        artStyle: 'fine art landscape photography with creative interpretation and artistic vision',
        formattedPrompt: `Create a ${aspectRatio === 'landscape' ? 'square' : aspectRatio === 'square' ? 'portrait' : 'landscape'} majestic ancient oak tree standing solitary in golden meadow with spreading canopy, centered symmetrical arrangement with tree as dominant focal point, wildflower patches, rolling hills in distance, puffy white clouds, dramatic side lighting with strong directional shadows and rim light definition, medium depth with sharp tree details transitioning to soft background meadow in fine art landscape photography with creative interpretation and artistic vision`
      },
      {
        aspectRatio,
        subject: 'dramatic coastal lighthouse standing tall against stormy ocean waves',
        composition: 'rule of thirds with lighthouse positioned for maximum visual impact',
        supportingElements: 'crashing waves, rocky cliff base, seabirds in flight, storm clouds',
        lighting: 'moody overcast lighting with dramatic cloud formations and atmospheric depth',
        depthOfField: 'deep focus capturing both lighthouse detail and expansive seascape',
        artStyle: 'dramatic seascape photography with emphasis on natural power and resilience',
        formattedPrompt: `Create a ${aspectRatio} dramatic coastal lighthouse standing tall against stormy ocean waves, rule of thirds with lighthouse positioned for maximum visual impact, crashing waves, rocky cliff base, seabirds in flight, storm clouds, moody overcast lighting with dramatic cloud formations and atmospheric depth, deep focus capturing both lighthouse detail and expansive seascape in dramatic seascape photography with emphasis on natural power and resilience`
      }
    ]
    
    return {
      analysis: analysisText,
      standardizedPrompt,
      variations
    }
  },

  // Generate images from standardized prompt
  async generateImagesFromPrompt(prompt: StandardizedPrompt, count: number = 3): Promise<GeneratedImage[]> {
    await new Promise(resolve => setTimeout(resolve, 3000))
    return generateMockImages(count, prompt.aspectRatio)
  },

  // Generate storytelling prompts
  async generateStorytellingPrompts(topic: string, count: number, conditions?: string): Promise<{
    prompts: StandardizedPrompt[]
  }> {
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const aspectRatios: AspectRatio[] = ['landscape', 'square', 'portrait']
    
    return {
      prompts: Array.from({ length: count }, (_, i) => {
        const aspectRatio = aspectRatios[i % aspectRatios.length]
        
        // Generate story-specific subjects based on topic
        const storySubjects = [
          `${topic} character discovering ancient magical artifact with glowing runes`,
          `${topic} hero standing at edge of mystical portal with swirling energy`,
          `${topic} adventurer exploring forgotten temple with ornate stone carvings`,
          `${topic} warrior wielding enchanted weapon during epic battle scene`,
          `${topic} sage meditating in sacred grove with ethereal light beams`,
          `${topic} creature emerging from misty forest with piercing glowing eyes`,
          `${topic} traveler gazing at floating islands connected by rainbow bridges`,
          `${topic} guardian protecting crystal sanctuary with divine power radiating`,
          `${topic} scholar reading ancient tome with magical symbols floating around`,
          `${topic} phoenix rising from flames with magnificent feather display`
        ]
        
        const storyCompositions = [
          'heroic low-angle perspective emphasizing character\'s importance and power',
          'dramatic diagonal composition creating dynamic movement and tension',
          'centered with radial composition drawing focus to magical elements',
          'rule of thirds placement with character against vast landscape backdrop',
          'intimate close-up revealing emotional depth and character details',
          'wide panoramic view showing epic scale of adventure setting',
          'asymmetrical balance with character offset against dramatic sky',
          'foreground-background layering with multiple story elements'
        ]
        
        const storySupportingElements = [
          'ancient ruins, floating magical particles, distant mountain peaks',
          'swirling mists, glowing crystals, weathered stone architecture',
          'mystical creatures, enchanted flora, shimmering water features',
          'dramatic storm clouds, lightning bolts, windswept landscapes',
          'sacred symbols, divine light rays, celestial phenomena',
          'treasure chests, forgotten artifacts, mysterious inscriptions',
          'magical portals, energy fields, otherworldly structures',
          'mythical beasts, elemental forces, supernatural manifestations'
        ]
        
        const subject = storySubjects[i % storySubjects.length]
        const composition = storyCompositions[i % storyCompositions.length]
        const supportingElements = storySupportingElements[i % storySupportingElements.length]
        
        const lighting = [
          'mystical golden light with magical particle effects and soft shadows',
          'dramatic chiaroscuro with supernatural glow and deep mysterious shadows',
          'ethereal moonlight with silver highlights and enchanted atmosphere',
          'warm firelight with dancing shadows and cozy magical ambiance',
          'cool blue magical aura with crystalline highlights and mystical mood',
          'sunset glow with magical enhancement and otherworldly color palette',
          'divine light beams with heavenly radiance and sacred atmosphere',
          'stormy dramatic lighting with magical lightning and epic intensity'
        ][i % 8]
        
        const depthOfField = [
          'shallow depth of field with magical blur effects highlighting main character',
          'deep focus maintaining clarity of epic landscape and all story elements',
          'selective focus on magical artifacts with dreamy background storytelling',
          'medium depth with sharp character details transitioning to mystical background'
        ][i % 4]
        
        const artStyle = [
          'fantasy digital art with rich colors and magical realism',
          'cinematic concept art with epic scale and dramatic storytelling',
          'painterly illustration with artistic brushwork and storybook quality',
          'photorealistic fantasy with detailed textures and believable magic'
        ][i % 4]
        
        // Add conditions if provided
        const conditionedSubject = conditions ? `${subject} incorporating ${conditions}` : subject
        
        const formattedPrompt = `Create a ${aspectRatio} ${conditionedSubject}, ${composition}, ${supportingElements}, ${lighting}, ${depthOfField} in ${artStyle}`
        
        return {
          aspectRatio,
          subject: conditionedSubject,
          composition,
          supportingElements,
          lighting,
          depthOfField,
          artStyle,
          formattedPrompt
        }
      })
    }
  },

  // Optimize existing prompts
  async optimizePrompts(prompts: string[]): Promise<{
    results: Array<{
      original: string
      standardized: StandardizedPrompt
      variants: StandardizedPrompt[]
    }>
  }> {
    await new Promise(resolve => setTimeout(resolve, 2500))
    
    const aspectRatios: AspectRatio[] = ['landscape', 'square', 'portrait']
    
    return {
      results: prompts.map((prompt, i) => {
        const aspectRatio = aspectRatios[i % aspectRatios.length]
        
        // Analyze and enhance the original prompt
        const enhancedSubjects = [
          'professional portrait subject with confident expression and natural posture',
          'serene mountain landscape with dramatic peaks and pristine alpine lake',
          'modern architectural structure with clean geometric lines and glass facades',
          'vibrant garden scene with blooming flowers and natural wildlife',
          'urban cityscape with dynamic street life and contemporary buildings',
          'peaceful forest interior with ancient trees and filtered sunlight',
          'dramatic ocean scene with powerful waves and rocky coastline',
          'cozy interior space with warm lighting and comfortable furnishings'
        ]
        
        const optimizedCompositions = [
          'rule of thirds placement creating balanced and visually appealing arrangement',
          'centered composition with symmetrical balance and formal presentation',
          'dynamic diagonal arrangement generating visual movement and energy',
          'intimate close-up framing highlighting essential details and textures',
          'wide panoramic perspective capturing comprehensive environmental context',
          'dramatic low-angle view emphasizing subject importance and grandeur',
          'overhead perspective providing unique viewpoint and spatial relationships',
          'layered foreground-background composition creating depth and dimension'
        ]
        
        const optimizedSupportingElements = [
          'professional studio setup, neutral background, complementary lighting accessories',
          'natural rock formations, mountain flora, crystal-clear water reflections',
          'surrounding urban context, landscaping elements, architectural details',
          'seasonal foliage, natural pathways, garden structures and water features',
          'street furniture, signage, pedestrians, and authentic urban atmosphere',
          'moss-covered logs, wildflower patches, natural forest undergrowth',
          'sea spray effects, coastal vegetation, dramatic sky formations',
          'decorative furnishings, ambient lighting, comfortable textiles and materials'
        ]
        
        const optimizedLighting = [
          'professional portrait lighting with key light, fill light, and subtle rim lighting',
          'golden hour natural lighting with warm tones and long gentle shadows',
          'architectural photography lighting emphasizing form, texture, and spatial depth',
          'soft natural daylight with even illumination and true color rendering',
          'urban ambient lighting with mixed sources creating authentic atmosphere',
          'filtered forest lighting with dappled patterns and mystical quality',
          'dramatic seascape lighting with high contrast and dynamic cloud formations',
          'warm interior lighting with layered ambient and accent illumination'
        ]
        
        const optimizedDepthOfField = [
          'shallow depth of field with precise subject focus and smooth background separation',
          'hyperfocal distance ensuring maximum scene sharpness from foreground to infinity',
          'medium depth maintaining subject clarity while softening distracting background elements',
          'selective focus highlighting key compositional elements with artistic blur',
          'deep focus preserving detail throughout the scene for documentary authenticity',
          'creative bokeh effects enhancing subject isolation and visual appeal',
          'graduated focus creating natural depth progression through scene layers',
          'tilt-shift perspective with strategic focus plane for artistic interpretation'
        ]
        
        const optimizedArtStyles = [
          'professional portrait photography with studio-quality lighting and retouching',
          'landscape photography with emphasis on natural beauty and environmental drama',
          'architectural photography highlighting design, form, and spatial relationships',
          'fine art photography with creative interpretation and artistic vision',
          'documentary photography capturing authentic moments and genuine emotions',
          'commercial photography with polished presentation and market appeal',
          'artistic digital photography with enhanced colors and creative processing',
          'photojournalistic style with authentic storytelling and emotional impact'
        ]
        
        const subject = enhancedSubjects[i % enhancedSubjects.length]
        const composition = optimizedCompositions[i % optimizedCompositions.length]
        const supportingElements = optimizedSupportingElements[i % optimizedSupportingElements.length]
        const lighting = optimizedLighting[i % optimizedLighting.length]
        const depthOfField = optimizedDepthOfField[i % optimizedDepthOfField.length]
        const artStyle = optimizedArtStyles[i % optimizedArtStyles.length]
        
        const optimizedPrompt = `Create a ${aspectRatio} ${subject}, ${composition}, ${supportingElements}, ${lighting}, ${depthOfField} in ${artStyle}`
        
        const standardized: StandardizedPrompt = {
          aspectRatio,
          subject,
          composition,
          supportingElements,
          lighting,
          depthOfField,
          artStyle,
          formattedPrompt: optimizedPrompt
        }
        
        // Generate 3 variants with different subjects and elements
        const variants: StandardizedPrompt[] = [
          {
            aspectRatio,
            subject: 'elegant fashion portrait with sophisticated styling and graceful pose',
            composition: 'dramatic low-angle view emphasizing subject elegance and poise',
            supportingElements: 'luxury interior setting, designer accessories, textured backdrop',
            lighting: 'dramatic fashion lighting with strong key light and subtle fill',
            depthOfField: 'shallow depth creating dramatic subject isolation and background separation',
            artStyle: 'high-fashion photography with editorial quality and luxury aesthetic',
            formattedPrompt: `Create a ${aspectRatio} elegant fashion portrait with sophisticated styling and graceful pose, dramatic low-angle view emphasizing subject elegance and poise, luxury interior setting, designer accessories, textured backdrop, dramatic fashion lighting with strong key light and subtle fill, shallow depth creating dramatic subject isolation and background separation in high-fashion photography with editorial quality and luxury aesthetic`
          },
          {
            aspectRatio: aspectRatio === 'portrait' ? 'square' : 'portrait',
            subject: 'environmental portrait showing person in their natural working environment',
            composition: 'environmental context with subject integrated into their workspace setting',
            supportingElements: 'professional tools, workspace details, contextual background elements',
            lighting: 'natural window lighting with authentic environmental illumination',
            depthOfField: 'medium depth maintaining both subject clarity and environmental context',
            artStyle: 'documentary portrait photography capturing authentic professional moments',
            formattedPrompt: `Create a ${aspectRatio === 'portrait' ? 'square' : 'portrait'} environmental portrait showing person in their natural working environment, environmental context with subject integrated into their workspace setting, professional tools, workspace details, contextual background elements, natural window lighting with authentic environmental illumination, medium depth maintaining both subject clarity and environmental context in documentary portrait photography capturing authentic professional moments`
          },
          {
            aspectRatio,
            subject: 'creative artistic portrait with experimental lighting and unique perspective',
            composition: 'unconventional framing with creative visual storytelling approach',
            supportingElements: 'artistic props, creative shadows, experimental visual elements',
            lighting: 'creative mixed lighting with colored gels and dramatic shadow play',
            depthOfField: 'selective focus with artistic blur creating visual intrigue and mystery',
            artStyle: 'contemporary art photography with experimental techniques and creative vision',
            formattedPrompt: `Create a ${aspectRatio} creative artistic portrait with experimental lighting and unique perspective, unconventional framing with creative visual storytelling approach, artistic props, creative shadows, experimental visual elements, creative mixed lighting with colored gels and dramatic shadow play, selective focus with artistic blur creating visual intrigue and mystery in contemporary art photography with experimental techniques and creative vision`
          }
        ]
        
        return {
          original: prompt,
          standardized,
          variants
        }
      })
    }
  },

  // Generate batch images for gallery
  async generateBatchImages(prompts: StandardizedPrompt[]): Promise<GeneratedItem[]> {
    await new Promise(resolve => setTimeout(resolve, 4000))
    
    return prompts.map((prompt, i) => ({
      id: `item-${Date.now()}-${i}`,
      prompt: prompt.formattedPrompt,
      standardizedPrompt: prompt,
      images: generateMockImages(3, prompt.aspectRatio),
      timestamp: Date.now() - Math.random() * 86400000 * 3, // Random time in last 3 days
      type: Math.random() > 0.6 ? 'storytelling' : Math.random() > 0.3 ? 'optimization' : 'reference-based',
      conversationLinks: getRandomItems(MOCK_CONVERSATION_LINKS, 2)
    })) as GeneratedItem[]
  }
}

// Generate initial mock gallery data
export function generateMockGalleryData(): GeneratedItem[] {
  const items: GeneratedItem[] = []
  const types: GeneratedItem['type'][] = ['batch', 'storytelling', 'optimization', 'reference-based']
  
  // Ensure balanced aspect ratio distribution
  const aspectRatioSequence: AspectRatio[] = [
    'landscape', 'square', 'portrait',    // First 3
    'portrait', 'landscape', 'square',    // Second 3  
    'square', 'portrait', 'landscape',    // Third 3
    'landscape', 'portrait', 'square'     // Final 3
  ]
  
  // Pre-defined varied subjects for different types
  const storySubjects = [
    'mystical fantasy wizard casting ancient spell with glowing magical staff',
    'brave knight riding through enchanted forest on noble steed',
    'ethereal fairy dancing among glowing flowers in moonlit garden',
    'dark sorcerer summoning shadow creatures in ancient temple ruins'
  ]
  
  const optimizationSubjects = [
    'professional business executive in modern office environment with confident demeanor',
    'creative artist working in bright studio space with painting supplies',
    'skilled chef preparing gourmet meal in professional kitchen setting',
    'tech entrepreneur presenting innovative ideas in modern workspace'
  ]
  
  const referenceSubjects = [
    'serene mountain landscape with crystal-clear alpine lake reflecting snow-capped peaks',
    'dramatic ocean coastline with powerful waves crashing against weathered rocky cliffs',
    'peaceful forest path winding through ancient trees with filtered sunlight',
    'vibrant sunset over rolling hills with wildflowers in foreground'
  ]
  
  // Generate 12 mock items with varied content and balanced aspect ratios
  for (let i = 0; i < 12; i++) {
    const type = types[i % types.length]
    const aspectRatio = aspectRatioSequence[i % aspectRatioSequence.length]
    
    let basePrompt = ''
    let standardizedPrompt: StandardizedPrompt
    
    if (type === 'storytelling') {
      const subjectIndex = i % storySubjects.length
      const storySubject = storySubjects[subjectIndex]
      const storyCompositions = [
        'heroic low-angle perspective emphasizing character importance and magical power',
        'dynamic action composition capturing movement and magical energy flow',
        'intimate close-up revealing character emotions and magical details',
        'wide establishing shot showing character in epic fantasy environment'
      ]
      const storySupportingElements = [
        'ancient ruins, floating magical particles, ethereal mist effects',
        'enchanted forest creatures, glowing mushrooms, mystical fog',
        'flower petals in magical breeze, sparkling dewdrops, fairy lights',
        'shadow creatures, ancient stone pillars, mystical energy vortex'
      ]
      const storyLighting = [
        'mystical golden light with magical particle effects and dramatic shadows',
        'ethereal moonlight with silver highlights and enchanted atmosphere',
        'warm magical glow with soft radiance and dreamy illumination',
        'dramatic dark lighting with supernatural purple and blue highlights'
      ]
      
      const composition = storyCompositions[subjectIndex]
      const supportingElements = storySupportingElements[subjectIndex]
      const lighting = storyLighting[subjectIndex]
      const depthOfField = 'shallow depth of field with magical blur effects highlighting main character'
      const artStyle = 'fantasy digital art with rich colors and magical realism'
      
      basePrompt = `Create a ${aspectRatio} ${storySubject}, ${composition}, ${supportingElements}, ${lighting}, ${depthOfField} in ${artStyle}`
      standardizedPrompt = {
        aspectRatio,
        subject: storySubject,
        composition,
        supportingElements,
        lighting,
        depthOfField,
        artStyle,
        formattedPrompt: basePrompt
      }
    } else if (type === 'optimization') {
      const subjectIndex = i % optimizationSubjects.length
      const optSubject = optimizationSubjects[subjectIndex]
      const optCompositions = [
        'rule of thirds placement creating balanced and visually appealing arrangement',
        'environmental context with subject integrated into their workspace setting',
        'dramatic diagonal composition emphasizing professional competence',
        'dynamic presentation pose with confident body language and engaging eye contact'
      ]
      const optSupportingElements = [
        'professional office furniture, modern technology, corporate atmosphere',
        'art supplies, natural lighting, creative workspace elements',
        'professional kitchen equipment, fresh ingredients, culinary tools',
        'modern tech equipment, startup environment, innovative workspace design'
      ]
      const optLighting = [
        'professional portrait lighting with key light, fill light, and subtle rim lighting',
        'natural window lighting with authentic environmental illumination',
        'dramatic task lighting highlighting professional skills and precision',
        'modern studio lighting with clean shadows and professional ambiance'
      ]
      
      const composition = optCompositions[subjectIndex]
      const supportingElements = optSupportingElements[subjectIndex]
      const lighting = optLighting[subjectIndex]
      const depthOfField = 'shallow depth of field with precise subject focus and smooth background separation'
      const artStyle = 'professional portrait photography with studio-quality lighting and retouching'
      
      basePrompt = `Create a ${aspectRatio} ${optSubject}, ${composition}, ${supportingElements}, ${lighting}, ${depthOfField} in ${artStyle}`
      standardizedPrompt = {
        aspectRatio,
        subject: optSubject,
        composition,
        supportingElements,
        lighting,
        depthOfField,
        artStyle,
        formattedPrompt: basePrompt
      }
    } else {
      // Reference-based or batch
      const subjectIndex = i % referenceSubjects.length
      const refSubject = referenceSubjects[subjectIndex]
      const refCompositions = [
        'rule of thirds placement creating natural balance with horizon line in lower third',
        'dramatic diagonal composition following the natural coastline through scene',
        'centered pathway leading eye through forest depth with natural framing',
        'wide panoramic composition capturing expansive landscape with foreground interest'
      ]
      const refSupportingElements = [
        'distant mountain ridges, scattered alpine wildflowers, gentle ripples on water surface',
        'sea spray effects, coastal vegetation, dramatic cloud formations in stormy sky',
        'moss-covered logs, woodland creatures, filtered light beams through canopy',
        'rolling hills, blooming wildflowers, scattered trees, peaceful countryside elements'
      ]
      const refLighting = [
        'golden hour natural lighting with warm amber tones and long gentle shadows',
        'dramatic storm lighting with high contrast and atmospheric intensity',
        'soft filtered forest light with dappled patterns and mystical quality',
        'vibrant sunset lighting with rich orange and pink hues painting the landscape'
      ]
      
      const composition = refCompositions[subjectIndex]
      const supportingElements = refSupportingElements[subjectIndex]
      const lighting = refLighting[subjectIndex]
      const depthOfField = 'deep focus maintaining sharpness throughout scene for maximum environmental detail'
      const artStyle = 'landscape photography emphasizing natural beauty and environmental authenticity'
      
      basePrompt = `Create a ${aspectRatio} ${refSubject}, ${composition}, ${supportingElements}, ${lighting}, ${depthOfField} in ${artStyle}`
      standardizedPrompt = {
        aspectRatio,
        subject: refSubject,
        composition,
        supportingElements,
        lighting,
        depthOfField,
        artStyle,
        formattedPrompt: basePrompt
      }
    }
    
    items.push({
      id: `mock-item-${i}`,
      prompt: basePrompt,
      standardizedPrompt,
      images: generateMockImages(Math.floor(Math.random() * 3) + 2, aspectRatio), // 2-4 images per item (reduced to avoid too many duplicates)
      timestamp: Date.now() - Math.random() * 86400000 * 14, // Random time in last 2 weeks
      type,
      conversationLinks: getRandomItems(MOCK_CONVERSATION_LINKS, Math.floor(Math.random() * 3) + 1),
      ...(type === 'storytelling' && { topic: 'Fantasy Adventure', additionalConditions: 'mystical atmosphere' }),
      ...(type === 'reference-based' && { referenceImage: MOCK_IMAGE_URLS.landscape[0] }),
      ...(type === 'optimization' && { originalPrompt: 'Simple portrait photo', optimizedPrompt: basePrompt })
    })
  }
  
  return items.sort((a, b) => b.timestamp - a.timestamp)
}