'use client'

import { useState } from 'react'

interface MessageComposerProps {
  onSendMessage: (content: string, contentType: 'text' | 'code', language?: string) => void
}

const LANGUAGES = [
  'typescript',
  'javascript',
  'python',
  'java',
  'cpp',
  'c',
  'csharp',
  'go',
  'rust',
  'php',
  'ruby',
  'swift',
  'kotlin',
  'sql',
  'html',
  'css',
  'json',
  'yaml',
  'markdown',
  'bash',
  'shell',
  'plaintext',
]

export default function MessageComposer({ onSendMessage }: MessageComposerProps) {
  const [message, setMessage] = useState('')
  const [isCodeMode, setIsCodeMode] = useState(false)
  const [language, setLanguage] = useState('typescript')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    onSendMessage(message, isCodeMode ? 'code' : 'text', isCodeMode ? language : undefined)
    setMessage('')
    setIsCodeMode(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !isCodeMode) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="bg-gray-800 border-t border-gray-700 p-4">
      {isCodeMode && (
        <div className="mb-3 flex items-center gap-3">
          <span className="text-sm text-gray-400">Language:</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="px-3 py-1 bg-gray-700 border border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
          <button
            onClick={() => setIsCodeMode(false)}
            className="ml-auto text-sm text-gray-400 hover:text-white"
          >
            Switch to text
          </button>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="flex-1">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isCodeMode ? 'Paste your code here...' : 'Type a message... (Shift+Enter for new line)'}
            className={`w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
              isCodeMode ? 'font-mono text-sm' : ''
            }`}
            rows={isCodeMode ? 8 : 3}
          />
        </div>
        
        <div className="flex flex-col gap-2">
          {!isCodeMode && (
            <button
              type="button"
              onClick={() => setIsCodeMode(true)}
              className="p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              title="Send code snippet"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </button>
          )}
          
          <button
            type="submit"
            disabled={!message.trim()}
            className="p-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Send message"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
      
      {!isCodeMode && (
        <p className="mt-2 text-xs text-gray-500">
          Supports Markdown formatting. Press Enter to send, Shift+Enter for new line.
        </p>
      )}
    </div>
  )
}


