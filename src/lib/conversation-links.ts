// Copilot conversation link management utilities

export interface ConversationLink {
  id: string
  url: string
  title: string
  createdAt: number
  imageIds: string[]
  promptType: 'reference' | 'storytelling' | 'optimization'
  prompt: string
}

export class ConversationLinkManager {
  private static instance: ConversationLinkManager
  private links: ConversationLink[] = []
  private isClient: boolean = false

  private constructor() {
    this.isClient = typeof window !== 'undefined'
    if (this.isClient) {
      this.loadFromStorage()
    }
  }

  static getInstance(): ConversationLinkManager {
    if (!ConversationLinkManager.instance) {
      ConversationLinkManager.instance = new ConversationLinkManager()
    }
    return ConversationLinkManager.instance
  }

  // Generate a new conversation link for a given prompt and images
  generateConversationLink(
    prompt: string, 
    imageIds: string[], 
    promptType: 'reference' | 'storytelling' | 'optimization'
  ): ConversationLink {
    const link: ConversationLink = {
      id: `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      url: `https://copilot.microsoft.com/chat/conversation_${promptType}_${Date.now()}`,
      title: this.generateLinkTitle(prompt, promptType),
      createdAt: Date.now(),
      imageIds,
      promptType,
      prompt
    }
    
    this.links.push(link)
    this.saveToStorage()
    return link
  }

  // Generate batch conversation links for multiple prompts
  generateBatchConversationLinks(
    prompts: Array<{
      prompt: string
      imageIds: string[]
      promptType: 'reference' | 'storytelling' | 'optimization'
    }>
  ): ConversationLink[] {
    const batchLinks = prompts.map(item => 
      this.generateConversationLink(item.prompt, item.imageIds, item.promptType)
    )
    return batchLinks
  }

  // Get all conversation links
  getAllLinks(): ConversationLink[] {
    return [...this.links].sort((a, b) => b.createdAt - a.createdAt)
  }

  // Get links by type
  getLinksByType(type: 'reference' | 'storytelling' | 'optimization'): ConversationLink[] {
    return this.links.filter(link => link.promptType === type)
  }

  // Get links for specific images
  getLinksForImages(imageIds: string[]): ConversationLink[] {
    return this.links.filter(link => 
      link.imageIds.some(id => imageIds.includes(id))
    )
  }

  // Export conversation links for sharing
  exportLinks(linkIds?: string[]): {
    links: ConversationLink[]
    exportDate: number
    totalCount: number
  } {
    const linksToExport = linkIds 
      ? this.links.filter(link => linkIds.includes(link.id))
      : this.links

    return {
      links: linksToExport,
      exportDate: Date.now(),
      totalCount: linksToExport.length
    }
  }

  // Export as CSV for easy sharing
  exportLinksAsCSV(linkIds?: string[]): string {
    const linksToExport = linkIds 
      ? this.links.filter(link => linkIds.includes(link.id))
      : this.links

    const headers = ['Title', 'URL', 'Type', 'Prompt', 'Created Date', 'Image Count']
    const rows = linksToExport.map(link => [
      `"${link.title}"`,
      link.url,
      link.promptType,
      `"${link.prompt.replace(/"/g, '""')}"`,
      new Date(link.createdAt).toISOString(),
      link.imageIds.length.toString()
    ])

    return [headers.join(','), ...rows.map(row => row.join(','))].join('\n')
  }

  // Delete conversation link
  deleteLink(linkId: string): boolean {
    const initialLength = this.links.length
    this.links = this.links.filter(link => link.id !== linkId)
    const deleted = this.links.length < initialLength
    if (deleted) {
      this.saveToStorage()
    }
    return deleted
  }

  // Update conversation link
  updateLink(linkId: string, updates: Partial<ConversationLink>): boolean {
    const linkIndex = this.links.findIndex(link => link.id === linkId)
    if (linkIndex === -1) return false

    this.links[linkIndex] = { ...this.links[linkIndex], ...updates }
    this.saveToStorage()
    return true
  }

  // Clear all conversation links
  clearAllLinks(): void {
    this.links = []
    this.saveToStorage()
  }

  // Private helper methods
  private generateLinkTitle(prompt: string, type: 'reference' | 'storytelling' | 'optimization'): string {
    const typePrefix = {
      reference: 'Ref',
      storytelling: 'Story',
      optimization: 'Opt'
    }[type]

    const shortPrompt = prompt.length > 40 
      ? prompt.substring(0, 40) + '...'
      : prompt

    const timestamp = new Date().toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })

    return `${typePrefix}: ${shortPrompt} (${timestamp})`
  }

  private saveToStorage(): void {
    if (!this.isClient) return
    
    try {
      localStorage.setItem('copilot_conversation_links', JSON.stringify(this.links))
    } catch (error) {
      console.error('Failed to save conversation links to storage:', error)
    }
  }

  private loadFromStorage(): void {
    if (!this.isClient) return
    
    try {
      const stored = localStorage.getItem('copilot_conversation_links')
      if (stored) {
        this.links = JSON.parse(stored)
      }
    } catch (error) {
      console.error('Failed to load conversation links from storage:', error)
      this.links = []
    }
  }
}

// Utility functions for components
// Note: This instance will only be properly initialized on the client side
export const conversationLinkManager = (() => {
  // Return null on server-side to prevent SSR issues
  if (typeof window === 'undefined') {
    return {
      generateConversationLink: () => ({
        id: '',
        url: '',
        title: '',
        createdAt: 0,
        imageIds: [],
        promptType: 'reference' as const,
        prompt: ''
      }),
      getAllLinks: () => [],
  exportLinks: () => ({ links: [], exportDate: Date.now(), totalCount: 0 }),
      exportLinksAsCSV: () => '',
  deleteLink: () => false,
      updateLink: () => false,
      clearAllLinks: () => {}
    }
  }
  return ConversationLinkManager.getInstance()
})()

export const generateConversationLinksForResult = (
  prompt: string,
  imageIds: string[],
  type: 'reference' | 'storytelling' | 'optimization'
): ConversationLink => {
  return conversationLinkManager.generateConversationLink(prompt, imageIds, type)
}

export const exportConversationLinks = (format: 'json' | 'csv' = 'json', linkIds?: string[]) => {
  if (format === 'csv') {
    const csvData = conversationLinkManager.exportLinksAsCSV(linkIds)
    const blob = new Blob([csvData], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `copilot-conversation-links-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  } else {
    const jsonData = conversationLinkManager.exportLinks(linkIds)
    const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `copilot-conversation-links-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }
}
