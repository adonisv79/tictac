import React, { useId } from 'react'

function ApiKeyPrompt({ apiKey, apiKeyChange, apiKeyFocused, apiKeyFocusChange }) {
  const handleChange = (e) => {
    apiKeyChange(e)
  }

  return (
    <div className="apiKeyPromptContainer">
      <h2>Enter Ollama API Key</h2>
      <p className="apiKeyHelp">
        Leave empty to use default localhost. Or enter your own Ollama API key.
      </p>
      <input
        type="text"
        value={apiKey}
        onChange={handleChange}
        onFocus={() => apiKeyFocusChange(true)}
        aria-label="Ollama API Key"
        placeholder="Enter API key (or leave empty)"
        className="apiKeyInput"
        id="apiKeyInput"
      />
      <div className="apiKeyPromptHint">
        Ollama will run at localhost:11434
      </div>
    </div>
  )
}

export default ApiKeyPrompt
