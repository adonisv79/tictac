import React, { useEffect } from 'react'
import ApiKeyPrompt from './ApiKeyPrompt.jsx'

function Settings({ apiKey, onKeyDownApiKey }) {
  // Load API key from localStorage on mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('apiKey')
    if (savedApiKey) {
      // Could use this to pre-fill input
    }
  }, [])

  return (
    <div>
      <ApiKeyPrompt />
    </div>
  )
}

export default Settings
