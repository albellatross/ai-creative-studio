# Standardized Prompt Format Specification

## Format Structure

```
Create a [aspect ratio] [subject description + composition + supporting elements + lighting effects + depth of field] in [art style].
```

## Parameters Breakdown

### [aspect ratio]
- **Options**: `landscape` | `square` | `portrait`
- **Usage**: Defines the image dimensions and orientation
- **Examples**: 
  - `landscape` - Wide horizontal format (16:9, 4:3)
  - `square` - Equal dimensions (1:1)
  - `portrait` - Tall vertical format (3:4, 9:16)

### [subject description]
- **Purpose**: The main subject and its state
- **Includes**: Subject identity, posture, action, expression
- **Examples**:
  - `professional portrait subject with confident expression and natural posture`
  - `serene mountain landscape with crystal-clear alpine lake reflecting snow-capped peaks`
  - `majestic eagle soaring through cloudy skies with wings fully extended`

### [composition]
- **Purpose**: Arrangement of subject(s) and scene elements
- **Includes**: Framing, positioning, visual flow
- **Examples**:
  - `rule of thirds placement creating balanced and visually appealing arrangement`
  - `centered with symmetrical balance and formal presentation`
  - `dramatic diagonal arrangement generating visual movement and energy`

### [supporting elements]
- **Purpose**: Additional objects or background details that enrich the scene
- **Includes**: Background objects, environmental details, contextual elements
- **Examples**:
  - `distant mountain ridges, scattered alpine wildflowers, gentle ripples on water surface`
  - `professional studio setup, neutral background, complementary lighting accessories`
  - `ancient ruins, floating magical particles, ethereal mist effects`

### [lighting effects]
- **Purpose**: Specification of light sources, direction, color, and intensity
- **Includes**: Light type, direction, quality, mood, shadows
- **Examples**:
  - `golden hour natural lighting with warm amber tones and long gentle shadows`
  - `professional portrait lighting with key light, fill light, and subtle rim lighting`
  - `dramatic chiaroscuro with strong directional light and deep mysterious shadows`

### [depth of field]
- **Purpose**: Level of focus and blur throughout the image
- **Includes**: Focus range, bokeh effects, sharpness distribution
- **Examples**:
  - `shallow depth of field with precise subject focus and smooth background separation`
  - `deep focus maintaining sharpness throughout scene for maximum environmental detail`
  - `medium depth with sharp foreground details transitioning to soft background`

### [art style]
- **Purpose**: Visual style and artistic approach
- **Includes**: Photography type, artistic medium, aesthetic approach
- **Examples**:
  - `professional portrait photography with studio-quality lighting and retouching`
  - `landscape photography emphasizing natural beauty and environmental authenticity`
  - `fantasy digital art with rich colors and magical realism`

## Complete Example Prompts

### Portrait Example
```
Create a portrait professional portrait subject with confident expression and natural posture, rule of thirds placement creating balanced and visually appealing arrangement, professional studio setup, neutral background, complementary lighting accessories, professional portrait lighting with key light, fill light, and subtle rim lighting, shallow depth of field with precise subject focus and smooth background separation in professional portrait photography with studio-quality lighting and retouching
```

### Landscape Example
```
Create a landscape serene mountain landscape with crystal-clear alpine lake reflecting snow-capped peaks, rule of thirds placement creating natural balance with horizon line in lower third, distant mountain ridges, scattered alpine wildflowers, gentle ripples on water surface, golden hour natural lighting with warm amber tones and long gentle shadows, deep focus maintaining sharpness throughout scene for maximum environmental detail in landscape photography emphasizing natural beauty and environmental authenticity
```

### Fantasy/Storytelling Example
```
Create a square mystical fantasy character discovering ancient magical artifact with glowing enchantments, heroic low-angle perspective emphasizing character importance and magical power, ancient ruins, floating magical particles, ethereal mist effects, mystical golden light with magical particle effects and dramatic shadows, shallow depth of field with magical blur effects highlighting main character in fantasy digital art with rich colors and magical realism
```

## Implementation in Code

### TypeScript Interface
```typescript
interface StandardizedPrompt {
  aspectRatio: 'landscape' | 'square' | 'portrait'
  subject: string
  composition: string
  supportingElements: string
  lighting: string
  depthOfField: string
  artStyle: string
  formattedPrompt: string
}
```

### Prompt Generation Function
```typescript
function generateStandardizedPrompt(params: Omit<StandardizedPrompt, 'formattedPrompt'>): StandardizedPrompt {
  const formattedPrompt = `Create a ${params.aspectRatio} ${params.subject}, ${params.composition}, ${params.supportingElements}, ${params.lighting}, ${params.depthOfField} in ${params.artStyle}`
  
  return {
    ...params,
    formattedPrompt
  }
}
```

## Quality Guidelines

### Subject Description
- Be specific about the main subject
- Include relevant details about state, action, or expression
- Avoid generic terms like "object" or "thing"

### Composition
- Specify framing and arrangement clearly
- Use recognized compositional terms
- Consider visual flow and balance

### Supporting Elements
- Add contextual richness without cluttering
- Maintain relevance to the main subject
- Use specific, descriptive terms

### Lighting Effects
- Specify quality (soft, hard, dramatic)
- Include direction (side, back, overhead)
- Mention color temperature when relevant
- Describe shadow characteristics

### Depth of Field
- Match the creative intent
- Consider subject isolation vs environmental context
- Use appropriate technical terminology

### Art Style
- Match the style to the subject matter
- Be specific about the artistic approach
- Consider the intended use case

## Common Patterns

### Professional Photography
- Focus on technical excellence
- Use industry-standard terminology
- Emphasize quality and precision

### Artistic/Creative
- Allow for creative interpretation
- Use expressive language
- Emphasize mood and atmosphere

### Documentary/Realistic
- Focus on authenticity
- Use natural lighting descriptions
- Emphasize environmental context

This standardized format ensures consistency, clarity, and optimal results across all prompt generation scenarios.
