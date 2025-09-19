# Mock API Integration with Standardized Prompt Format

## Overview
The application now includes a comprehensive mock API that provides realistic image data and functionality using the **correct standardized prompt format**. All features work with simulated API calls that return real image URLs from Unsplash.

## Standardized Prompt Format

All prompts now follow the exact specification:

```
Create a [aspect ratio] [subject description + composition + supporting elements + lighting effects + depth of field] in [art style].
```

### Example Generated Prompts

**Portrait Example:**
```
Create a portrait professional portrait subject with confident expression and natural posture, rule of thirds placement creating balanced and visually appealing arrangement, professional studio setup, neutral background, complementary lighting accessories, professional portrait lighting with key light, fill light, and subtle rim lighting, shallow depth of field with precise subject focus and smooth background separation in professional portrait photography with studio-quality lighting and retouching
```

**Landscape Example:**
```
Create a landscape serene mountain landscape with crystal-clear alpine lake reflecting snow-capped peaks, rule of thirds placement creating natural balance with horizon line in lower third, distant mountain ridges, scattered alpine wildflowers, gentle ripples on water surface, golden hour natural lighting with warm amber tones and long gentle shadows, deep focus maintaining sharpness throughout scene for maximum environmental detail in landscape photography emphasizing natural beauty and environmental authenticity
```

**Fantasy/Storytelling Example:**
```
Create a square mystical fantasy character discovering ancient magical artifact with glowing enchantments, heroic low-angle perspective emphasizing character importance and magical power, ancient ruins, floating magical particles, ethereal mist effects, mystical golden light with magical particle effects and dramatic shadows, shallow depth of field with magical blur effects highlighting main character in fantasy digital art with rich colors and magical realism
```

## Features Implemented

### 🖼️ Mock Image Gallery
- **12 pre-loaded mock gallery items** with real Unsplash images
- **Multiple aspect ratios**: landscape, square, portrait
- **Review statuses**: waiting, under-review, approved
- **Realistic conversation links** and timestamps

### 🔄 Mock API Functions

#### 1. Reference Image Analysis
```typescript
mockCopilotAPI.analyzeReferenceImage(imageFile)
```
- **Simulates**: 2-second analysis delay
- **Returns**: Detailed image analysis + standardized prompt + 3 variations
- **Images**: Real Unsplash photos matching the analysis

#### 2. Storytelling Prompt Generation
```typescript
mockCopilotAPI.generateStorytellingPrompts(topic, count, conditions)
```
- **Simulates**: 1.5-second generation delay
- **Returns**: 5 or 10 story prompts with standardized format
- **Images**: 3 images per prompt from curated Unsplash collections

#### 3. Prompt Optimization
```typescript
mockCopilotAPI.optimizePrompts(promptArray)
```
- **Simulates**: 2.5-second optimization delay
- **Returns**: Optimized prompts with variants
- **Images**: Enhanced images matching optimized prompts

#### 4. Batch Image Generation
```typescript
mockCopilotAPI.generateImagesFromPrompt(prompt, count)
```
- **Simulates**: 3-second generation delay
- **Returns**: Multiple images with conversation links
- **Quality**: High-resolution Unsplash images

## Mock Data Sources

### Image Collections
- **Landscape**: Mountain lakes, forests, coastlines (8 images)
- **Square**: Architecture, nature, abstract (8 images)  
- **Portrait**: People, animals, vertical scenes (8 images)

### Conversation Links
- **Format**: `https://github.com/copilot/conversations/{id}`
- **Auto-generated**: Unique IDs for each image
- **Tracking**: Full conversation history simulation

### Gallery Data
- **Types**: Reference-based, Storytelling, Optimization, Batch
- **Timestamps**: Realistic date ranges (last 2 weeks)
- **Metadata**: Complete prompt information and variations

## Testing the Features

### 1. Reference Images
1. Click "Reference-Based Generation"
2. Upload any image or paste from clipboard
3. Click "Analyze Image" → See 2-second loading simulation
4. View generated standardized prompt
5. Click "Generate Images" → See 3-second generation simulation
6. Browse real Unsplash images matching your reference

### 2. Storytelling Generation
1. Click "Prompt Generation"
2. Enter a topic (e.g., "Fantasy Adventure")
3. Choose 5 or 10 prompts
4. Add optional conditions
5. Click "Generate" → See 1.5-second + 3-second per prompt simulation
6. View multiple story prompts with real images

### 3. Prompt Optimization
1. Click "Prompt Optimization"
2. Paste multiple prompts (one per line)
3. Click "Optimize" → See 2.5-second optimization simulation
4. Review optimized prompts
5. Generate images → See real optimized results

### 4. Gallery Management
1. Click "My Gallery" → See 12 pre-loaded items
2. Filter by type, review status, aspect ratio
3. Use A/B comparison mode
4. Export functionality with conversation links
5. Review status workflow (waiting → under-review → approved)

## Technical Implementation

### Real Image URLs
```javascript
// Example Unsplash URLs used
const LANDSCAPE_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
  // ... 6 more high-quality landscape images
]
```

### Realistic Delays
- **Image Analysis**: 2 seconds
- **Prompt Generation**: 1.5 seconds + 3 seconds per batch
- **Optimization**: 2.5 seconds
- **Image Generation**: 3 seconds per prompt

### Data Persistence
- **LocalStorage**: All gallery items persist between sessions
- **Mock Data**: Pre-loaded on first visit
- **Export**: Full conversation link tracking

## Benefits

✅ **Realistic User Experience**: Actual loading times and real images
✅ **Complete Workflow**: End-to-end testing without backend
✅ **Development Ready**: Easy to replace with real API endpoints
✅ **Demo Friendly**: Impressive showcase with real visual content
✅ **Type Safe**: Full TypeScript integration with existing interfaces

## Next Steps

To connect to a real API:
1. Replace `mockCopilotAPI` imports with actual API client
2. Update endpoint URLs in the API functions
3. Modify delay/loading logic as needed
4. Keep the same TypeScript interfaces for seamless transition

**The mock API provides a complete, realistic simulation that makes the application immediately usable and visually impressive!**
