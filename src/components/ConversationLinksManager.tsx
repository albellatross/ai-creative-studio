'use client'

import { useState, useEffect } from 'react'
import { conversationLinkManager, ConversationLink, exportConversationLinks } from '@/lib/conversation-links'

interface ConversationLinksManagerProps {
  onBack: () => void
}

export default function ConversationLinksManager({ onBack }: ConversationLinksManagerProps) {
  const [links, setLinks] = useState<ConversationLink[]>([])
  const [selectedLinks, setSelectedLinks] = useState<string[]>([])
  const [filter, setFilter] = useState<'all' | 'reference' | 'storytelling' | 'optimization'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [linkToDelete, setLinkToDelete] = useState<string | null>(null)

  useEffect(() => {
    loadLinks()
  }, [])

  const loadLinks = () => {
    const allLinks = conversationLinkManager.getAllLinks()
    setLinks(allLinks)
  }

  const filteredLinks = links.filter(link => {
    const matchesFilter = filter === 'all' || link.promptType === filter
    const matchesSearch = link.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          link.prompt.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleLinkSelect = (linkId: string) => {
    setSelectedLinks(prev => 
      prev.includes(linkId) 
        ? prev.filter(id => id !== linkId)
        : [...prev, linkId]
    )
  }

  const handleSelectAll = () => {
    if (selectedLinks.length === filteredLinks.length) {
      setSelectedLinks([])
    } else {
      setSelectedLinks(filteredLinks.map(link => link.id))
    }
  }

  const handleDeleteLink = (linkId: string) => {
    setLinkToDelete(linkId)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (linkToDelete) {
      conversationLinkManager.deleteLink(linkToDelete)
      loadLinks()
      setSelectedLinks(prev => prev.filter(id => id !== linkToDelete))
    }
    setShowDeleteModal(false)
    setLinkToDelete(null)
  }

  const handleBulkDelete = () => {
    selectedLinks.forEach(linkId => conversationLinkManager.deleteLink(linkId))
    loadLinks()
    setSelectedLinks([])
  }

  const handleExport = (format: 'json' | 'csv') => {
    const linksToExport = selectedLinks.length > 0 ? selectedLinks : undefined
    exportConversationLinks(format, linksToExport)
  }

  const openConversationLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'reference': return 'bg-blue-100 text-blue-800'
      case 'storytelling': return 'bg-purple-100 text-purple-800'
      case 'optimization': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'reference': return '🖼️'
      case 'storytelling': return '📚'
      case 'optimization': return '⚡'
      default: return '🔗'
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFBF8]">
      {/* Header */}
      <div className="bg-white/50 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/70 hover:bg-white shadow-lg hover:shadow-xl border border-white/50 transition-all duration-300"
            >
              <span className="text-gray-700">←</span>
              <span className="text-gray-700 font-medium">Back</span>
            </button>
            
            <div className="text-center flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Conversation Links Manager
              </h1>
              <p className="text-gray-600 text-lg">
                Manage and export your Copilot conversation links
              </p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => handleExport('csv')}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
              >
                Export CSV
              </button>
              <button
                onClick={() => handleExport('json')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
              >
                Export JSON
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Search */}
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search conversation links..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Type Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Type:</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                {[
                  { key: 'all', label: 'All', icon: '🔗' },
                  { key: 'reference', label: 'Reference', icon: '🖼️' },
                  { key: 'storytelling', label: 'Story', icon: '📚' },
                  { key: 'optimization', label: 'Optimization', icon: '⚡' }
                ].map(type => (
                  <button
                    key={type.key}
                    onClick={() => setFilter(type.key as any)}
                    className={`px-3 py-1 rounded text-sm font-medium transition-all flex items-center gap-1 ${
                      filter === type.key
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <span>{type.icon}</span>
                    {type.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bulk Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-4">
              <button
                onClick={handleSelectAll}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                {selectedLinks.length === filteredLinks.length ? 'Deselect All' : 'Select All'}
              </button>
              <span className="text-sm text-gray-600">
                {filteredLinks.length} links • {selectedLinks.length} selected
              </span>
            </div>
            
            {selectedLinks.length > 0 && (
              <div className="flex gap-2">
                <button
                  onClick={() => handleExport('csv')}
                  className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                >
                  Export Selected CSV
                </button>
                <button
                  onClick={() => handleExport('json')}
                  className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                >
                  Export Selected JSON
                </button>
                <button
                  onClick={handleBulkDelete}
                  className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                >
                  Delete Selected
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Links List */}
        <div className="space-y-4">
          {filteredLinks.map((link) => (
            <div
              key={link.id}
              className={`bg-white rounded-xl shadow-sm p-6 border-2 transition-all ${
                selectedLinks.includes(link.id)
                  ? 'border-blue-500 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <input
                    type="checkbox"
                    checked={selectedLinks.includes(link.id)}
                    onChange={() => handleLinkSelect(link.id)}
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-1 rounded ${getTypeColor(link.promptType)}`}>
                        {getTypeIcon(link.promptType)} {link.promptType}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(link.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {link.imageIds.length} images
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{link.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{link.prompt}</p>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openConversationLink(link.url)}
                        className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Open in Copilot
                      </button>
                      
                      <button
                        onClick={() => navigator.clipboard.writeText(link.url)}
                        className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy Link
                      </button>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleDeleteLink(link.id)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredLinks.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔗</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No conversation links found</h3>
            <p className="text-gray-600">
              {searchTerm ? 'Try adjusting your search terms.' : 'Generate some images to create conversation links!'}
            </p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Delete Conversation Link</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this conversation link? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
