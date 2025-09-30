"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, X, Send } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Comprehensive AI Model Database
const AI_MODEL_PROVIDERS = {
  openai: {
    name: "OpenAI",
    color: "bg-chart-1",
    models: [
      { id: "gpt-4o", name: "GPT-4o", description: "Latest flagship model" },
      { id: "gpt-4o-mini", name: "GPT-4o mini", description: "Efficient version" },
      { id: "gpt-4-turbo", name: "GPT-4 Turbo", description: "Enhanced GPT-4" },
      { id: "gpt-4", name: "GPT-4", description: "Powerful reasoning" },
      { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", description: "Fast and capable" },
      { id: "o1-preview", name: "o1-preview", description: "Reasoning model" },
      { id: "o1-mini", name: "o1-mini", description: "Faster reasoning" }
    ]
  },
  anthropic: {
    name: "Anthropic",
    color: "bg-chart-2", 
    models: [
      { id: "claude-3.5-sonnet", name: "Claude 3.5 Sonnet", description: "Latest and most capable" },
      { id: "claude-3-opus", name: "Claude 3 Opus", description: "Most powerful model" },
      { id: "claude-3-sonnet", name: "Claude 3 Sonnet", description: "Balanced performance" },
      { id: "claude-3-haiku", name: "Claude 3 Haiku", description: "Fastest model" },
      { id: "claude-2.1", name: "Claude 2.1", description: "Previous generation" },
      { id: "claude-2", name: "Claude 2", description: "Earlier version" },
      { id: "claude-instant", name: "Claude Instant", description: "Quick responses" }
    ]
  },
  google: {
    name: "Google",
    color: "bg-chart-3",
    models: [
      { id: "gemini-1.5-pro", name: "Gemini 1.5 Pro", description: "Advanced reasoning" },
      { id: "gemini-1.5-flash", name: "Gemini 1.5 Flash", description: "Fast multimodal" },
      { id: "gemini-pro", name: "Gemini Pro", description: "Production ready" },
      { id: "gemini-pro-vision", name: "Gemini Pro Vision", description: "Multimodal capabilities" },
      { id: "gemini-ultra", name: "Gemini Ultra", description: "Most capable (limited)" },
      { id: "palm-2", name: "PaLM 2", description: "Previous generation" }
    ]
  },
  meta: {
    name: "Meta",
    color: "bg-chart-4",
    models: [
      { id: "llama-3.1-405b", name: "Llama 3.1 405B", description: "Largest open model" },
      { id: "llama-3.1-70b", name: "Llama 3.1 70B", description: "Efficient large model" },
      { id: "llama-3.1-8b", name: "Llama 3.1 8B", description: "Compact model" },
      { id: "llama-3-70b", name: "Llama 3 70B", description: "Previous version" },
      { id: "llama-3-8b", name: "Llama 3 8B", description: "Small efficient" },
      { id: "llama-2-70b", name: "Llama 2 70B", description: "Earlier generation" }
    ]
  },
  mistral: {
    name: "Mistral AI",
    color: "bg-chart-5", 
    models: [
      { id: "mistral-large", name: "Mistral Large", description: "Most capable" },
      { id: "mistral-medium", name: "Mistral Medium", description: "Balanced" },
      { id: "mistral-small", name: "Mistral Small", description: "Efficient" },
      { id: "mixtral-8x7b", name: "Mixtral 8x7B", description: "Mixture of experts" },
      { id: "mistral-7b", name: "Mistral 7B", description: "Base model" }
    ]
  },
  other: {
    name: "Other",
    color: "bg-muted",
    models: [
      { id: "custom", name: "Custom/Local Model", description: "Self-hosted or other" },
      { id: "unknown", name: "Unknown Model", description: "Unspecified model" }
    ]
  }
}

// Generate flat model list for easier access
const ALL_MODELS = Object.entries(AI_MODEL_PROVIDERS).flatMap(([providerId, provider]) =>
  provider.models.map(model => ({
    ...model,
    providerId,
    providerName: provider.name,
    color: provider.color,
    fullName: `${provider.name} ${model.name}`
  }))
)

const SUGGESTED_TAGS = [
  "python", "javascript", "typescript", "react", "nextjs", "algorithm", 
  "database", "sql", "api", "backend", "frontend", "css", "html",
  "docker", "kubernetes", "devops", "git", "workflow", "optimization",
  "async", "promises", "programming", "web-development", "debugging"
]

// Legacy support - map old model names to new IDs (for future use)
// const LEGACY_MODEL_MAPPING: Record<string, string> = {
//   "ChatGPT-4": "gpt-4",
//   "ChatGPT-4 Turbo": "gpt-4-turbo",
//   "ChatGPT-3.5 Turbo": "gpt-3.5-turbo",
//   "Claude Opus": "claude-3-opus", 
//   "Claude Sonnet": "claude-3.5-sonnet",
//   "Gemini Pro": "gemini-pro",
//   "Gemini Ultra": "gemini-ultra",
//   "Other": "custom"
// }

type ConversationMode = 'single' | 'multi-turn'
type ConversationTurn = {
  id: string
  type: 'user' | 'ai'
  content: string
}

export function SubmitConversation() {
  const router = useRouter()
  
  // Mode selection
  const [mode, setMode] = useState<ConversationMode>('single')
  
  // Single exchange mode states
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  
  // Multi-turn mode states
  const [multiTurnApproach, setMultiTurnApproach] = useState<'build' | 'paste'>('build')
  const [rawConversation, setRawConversation] = useState("")
  const [conversationTurns, setConversationTurns] = useState<ConversationTurn[]>([])
  const [segmentedRanges, setSegmentedRanges] = useState<Array<{start: number; end: number; type: 'user' | 'ai'; id: string}>>([])
  
  // Common states
  const [selectedModel, setSelectedModel] = useState("")
  const [selectedProvider, setSelectedProvider] = useState<string>("")
  const [modelSearch, setModelSearch] = useState("")
  const [shareLink, setShareLink] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [newTag, setNewTag] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddTag = (tag: string) => {
    if (tag.trim() && !tags.includes(tag.trim()) && tags.length < 5) {
      setTags([...tags, tag.trim()])
      setNewTag("")
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
  }

  // Multi-turn conversation handlers
  const addNewTurn = (type: 'user' | 'ai') => {
    const newTurn: ConversationTurn = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: ""
    }
    setConversationTurns([...conversationTurns, newTurn])
  }

  const updateTurnContent = (id: string, content: string) => {
    setConversationTurns(turns => 
      turns.map(turn => 
        turn.id === id ? { ...turn, content } : turn
      )
    )
  }

  const removeTurn = (id: string) => {
    setConversationTurns(turns => turns.filter(turn => turn.id !== id))
  }

  const markSelectionAs = (type: 'user' | 'ai') => {
    const textarea = document.getElementById('raw-conversation') as HTMLTextAreaElement
    if (!textarea) return
    
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    
    if (start === end) {
      alert('Please select some text first')
      return
    }
    
    const selectedText = rawConversation.substring(start, end)
    if (selectedText.trim().length === 0) {
      alert('Please select some text first')
      return
    }
    
    const newRange = {
      start,
      end,
      type,
      id: Math.random().toString(36).substr(2, 9)
    }
    
    setSegmentedRanges(ranges => [...ranges, newRange])
    
    // Clear selection
    textarea.selectionStart = textarea.selectionEnd = end
  }

  // Model selection helpers
  const getSelectedModelDetails = () => {
    return ALL_MODELS.find(model => model.id === selectedModel)
  }

  const handleModelSelect = (modelId: string) => {
    setSelectedModel(modelId)
    setModelSearch("")
  }

  const filteredModels = modelSearch.trim() 
    ? ALL_MODELS.filter(model => 
        model.name.toLowerCase().includes(modelSearch.toLowerCase()) ||
        model.providerName.toLowerCase().includes(modelSearch.toLowerCase()) ||
        model.description.toLowerCase().includes(modelSearch.toLowerCase())
      )
    : ALL_MODELS

  const groupedFilteredModels = selectedProvider && selectedProvider !== 'all'
    ? { [selectedProvider]: AI_MODEL_PROVIDERS[selectedProvider as keyof typeof AI_MODEL_PROVIDERS] }
    : AI_MODEL_PROVIDERS

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate based on mode
    if (mode === 'single') {
      if (!input.trim() || !output.trim() || !selectedModel) {
        alert("Please fill in all required fields")
        return
      }
    } else {
      // Multi-turn validation
      if (!selectedModel || tags.length === 0) {
        alert("Please fill in required fields")
        return
      }
      if (conversationTurns.length === 0 && segmentedRanges.length === 0) {
        alert("Please add conversation content")
        return
      }
    }

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Generate mock ID and redirect
    const newId = Math.random().toString(36).substr(2, 9)
    router.push(`/conversation/${newId}`)
  }

  const isValid = mode === 'single' 
    ? input.trim().length >= 10 && 
      output.trim().length >= 50 && 
      selectedModel &&
      tags.length >= 1
    : selectedModel &&
      tags.length >= 1 &&
      (conversationTurns.length > 0 || segmentedRanges.length > 0)

  return (
    <div className="w-full min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to conversations
          </Link>
          
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2 text-foreground">Submit AI Conversation</h1>
            <p className="text-muted-foreground text-base">
              Share your AI conversation to help others discover solutions
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="bg-card border border-border rounded-lg p-4">
            <Label className="text-base font-bold text-foreground uppercase tracking-wide mb-3 block">
              Conversation Type
            </Label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setMode('single')}
                className={`
                  px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium flex-1
                  ${mode === 'single' 
                    ? 'bg-primary text-primary-foreground border-transparent' 
                    : 'bg-muted hover:bg-muted/80 border-border hover:border-border/70 text-foreground'
                  }
                `}
              >
                <div className="text-center">
                  <div className="font-bold">Single Exchange</div>
                  <div className="text-xs opacity-80 mt-1">One question, one answer</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setMode('multi-turn')}
                className={`
                  px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium flex-1
                  ${mode === 'multi-turn' 
                    ? 'bg-primary text-primary-foreground border-transparent' 
                    : 'bg-muted hover:bg-muted/80 border-border hover:border-border/70 text-foreground'
                  }
                `}
              >
                <div className="text-center">
                  <div className="font-bold">Multi-turn Conversation</div>
                  <div className="text-xs opacity-80 mt-1">Back-and-forth dialogue</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Conversation Content - Conditional based on mode */}
          {mode === 'single' ? (
            <>
              {/* Single Exchange - Input Section */}
              <div className="bg-card border border-border rounded-lg p-6">
                <Label htmlFor="input" className="text-base font-bold text-foreground uppercase tracking-wide mb-3 block">
                  Input *
                </Label>
                <Textarea
                  id="input"
                  placeholder="Enter your prompt or question to the AI..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="min-h-24 text-base resize-y"
                  required
                  minLength={10}
                  maxLength={5000}
                />
                <div className="mt-2 text-sm text-muted-foreground">
                  {input.length}/5000 characters (minimum 10)
                </div>
              </div>

              {/* Single Exchange - Output Section */}
              <div className="bg-card border border-border rounded-lg p-6">
                <Label htmlFor="output" className="text-base font-bold text-foreground uppercase tracking-wide mb-3 block">
                  Output *
                </Label>
                <Textarea
                  id="output"
                  placeholder="Paste the AI's response here..."
                  value={output}
                  onChange={(e) => setOutput(e.target.value)}
                  className="min-h-48 text-base resize-y font-mono bg-muted/50"
                  required
                  minLength={50}
                  maxLength={50000}
                />
                <div className="mt-2 text-sm text-muted-foreground">
                  {output.length}/50,000 characters (minimum 50)
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Multi-turn Conversation */}
              <div className="bg-card border border-border rounded-lg p-6">
                <Label className="text-base font-bold text-foreground uppercase tracking-wide mb-3 block">
                  Multi-turn Conversation *
                </Label>
                
                {/* Tab-like approach selector */}
                <div className="flex gap-2 mb-4 bg-muted p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setMultiTurnApproach('build')}
                    className={`
                      flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors
                      ${multiTurnApproach === 'build' 
                        ? 'bg-background text-foreground shadow-sm' 
                        : 'text-muted-foreground hover:text-foreground'
                      }
                    `}
                  >
                    📝 Build Turn-by-Turn
                  </button>
                  <button
                    type="button"
                    onClick={() => setMultiTurnApproach('paste')}
                    className={`
                      flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors
                      ${multiTurnApproach === 'paste' 
                        ? 'bg-background text-foreground shadow-sm' 
                        : 'text-muted-foreground hover:text-foreground'
                      }
                    `}
                  >
                    📋 Paste & Segment
                  </button>
                </div>

                {multiTurnApproach === 'build' ? (
                  /* Turn-by-turn builder */
                  <div className="space-y-4">
                    {conversationTurns.map((turn, index) => (
                      <div key={turn.id} className="border border-border/30 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Badge 
                              variant={turn.type === 'user' ? 'default' : 'secondary'}
                              className="text-xs font-medium"
                            >
                              {turn.type === 'user' ? '👤 User' : '🤖 AI'}
                            </Badge>
                            <span className="text-sm text-muted-foreground">Turn {index + 1}</span>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeTurn(turn.id)}
                            className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        <Textarea
                          placeholder={turn.type === 'user' ? 'Enter user message...' : 'Enter AI response...'}
                          value={turn.content}
                          onChange={(e) => updateTurnContent(turn.id, e.target.value)}
                          className={`min-h-20 text-sm resize-y ${turn.type === 'ai' ? 'font-mono bg-muted/50' : ''}`}
                          maxLength={10000}
                        />
                        <div className="mt-1 text-xs text-muted-foreground">
                          {turn.content.length}/10,000 characters
                        </div>
                      </div>
                    ))}
                    
                    {/* Add turn buttons */}
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addNewTurn('user')}
                        className="flex-1"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add User Message
                      </Button>
                      <Button
                        type="button"
                        variant="outline" 
                        size="sm"
                        onClick={() => addNewTurn('ai')}
                        className="flex-1"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add AI Response
                      </Button>
                    </div>
                    
                    {conversationTurns.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        <p className="text-sm">No conversation turns yet.</p>
                        <p className="text-xs mt-1">Click the buttons above to start building your conversation.</p>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Paste & Segment approach */
                  <div className="space-y-4">
                    {/* Instructions */}
                    <div className="bg-muted/50 border border-border/30 rounded-lg p-4">
                      <h4 className="text-sm font-bold text-foreground mb-2">How to use Paste & Segment:</h4>
                      <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                        <li>Paste your entire conversation in the text area below</li>
                        <li>Select text that was written by you (the user)</li>
                        <li>Click &quot;Mark as User&quot; to highlight it</li>
                        <li>Select text that was written by the AI</li>
                        <li>Click &quot;Mark as AI&quot; to highlight it</li>
                        <li>Continue until all important parts are marked</li>
                      </ol>
                    </div>

                    {/* Paste area */}
                    <div>
                      <Label htmlFor="raw-conversation" className="text-sm font-medium text-foreground mb-2 block">
                        Raw Conversation Text
                      </Label>
                      <Textarea
                        id="raw-conversation"
                        placeholder="Paste your entire conversation here..."
                        value={rawConversation}
                        onChange={(e) => setRawConversation(e.target.value)}
                        className="min-h-48 text-sm resize-y font-mono"
                        maxLength={50000}
                      />
                      <div className="mt-1 text-xs text-muted-foreground">
                        {rawConversation.length}/50,000 characters
                      </div>
                    </div>

                    {/* Segmentation controls */}
                    {rawConversation.length > 0 && (
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => markSelectionAs('user')}
                          className="flex-1"
                        >
                          👤 Mark as User
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => markSelectionAs('ai')}
                          className="flex-1"
                        >
                          🤖 Mark as AI
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setSegmentedRanges([])}
                        >
                          Clear All
                        </Button>
                      </div>
                    )}

                    {/* Segmented preview */}
                    {segmentedRanges.length > 0 && (
                      <div>
                        <Label className="text-sm font-medium text-foreground mb-2 block">
                          Segmented Conversation Preview
                        </Label>
                        <div className="border border-border/30 rounded-lg p-4 bg-muted/30 space-y-3">
                          {segmentedRanges
                            .sort((a, b) => a.start - b.start)
                            .map((range) => (
                              <div key={range.id} className="flex items-start gap-3">
                                <Badge 
                                  variant={range.type === 'user' ? 'default' : 'secondary'}
                                  className="text-xs font-medium mt-1 flex-shrink-0"
                                >
                                  {range.type === 'user' ? '👤 User' : '🤖 AI'}
                                </Badge>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm text-foreground break-words">
                                    {rawConversation.substring(range.start, range.end)}
                                  </p>
                                </div>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setSegmentedRanges(ranges => 
                                    ranges.filter(r => r.id !== range.id)
                                  )}
                                  className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive flex-shrink-0"
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}

                    {rawConversation.length > 0 && segmentedRanges.length === 0 && (
                      <div className="text-center py-6 text-muted-foreground">
                        <p className="text-sm">Select text above and use the buttons to mark it as User or AI content.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Model Selection */}
          <div className="bg-card border border-border rounded-lg p-6">
            <Label className="text-base font-bold text-foreground uppercase tracking-wide mb-3 block">
              AI Model *
            </Label>
            
            {/* Selected Model Display */}
            {selectedModel && (
              <div className="mb-4 p-3 rounded-lg border border-border/50 bg-muted/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge 
                      className={`${getSelectedModelDetails()?.color} text-white text-xs font-medium px-2 py-1`}
                    >
                      {getSelectedModelDetails()?.providerName}
                    </Badge>
                    <div>
                      <div className="font-medium text-sm text-foreground">
                        {getSelectedModelDetails()?.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {getSelectedModelDetails()?.description}
                      </div>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedModel("")}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Change
                  </Button>
                </div>
              </div>
            )}

            {/* Model Selection Interface */}
            {!selectedModel && (
              <div className="space-y-4">
                {/* Search */}
                <div>
                  <Input
                    placeholder="Search models (e.g., GPT-4, Claude, Gemini)..."
                    value={modelSearch}
                    onChange={(e) => setModelSearch(e.target.value)}
                    className="text-sm"
                  />
                </div>

                {/* Provider Filter */}
                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                    Filter by Provider
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant={selectedProvider === 'all' || !selectedProvider ? 'default' : 'outline'}
                      className="cursor-pointer hover:bg-primary/80 transition-colors text-xs px-3 py-1"
                      onClick={() => setSelectedProvider('all')}
                    >
                      All Providers
                    </Badge>
                    {Object.entries(AI_MODEL_PROVIDERS).map(([providerId, provider]) => (
                      <Badge
                        key={providerId}
                        variant={selectedProvider === providerId ? 'default' : 'outline'}
                        className="cursor-pointer hover:bg-primary/80 transition-colors text-xs px-3 py-1"
                        onClick={() => setSelectedProvider(providerId)}
                      >
                        {provider.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Model Groups */}
                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {Object.entries(groupedFilteredModels).map(([providerId, provider]) => {
                    const modelsInProvider = filteredModels.filter(model => model.providerId === providerId)
                    if (modelsInProvider.length === 0) return null

                    return (
                      <div key={providerId} className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge 
                            className={`${provider.color} text-white text-xs font-medium px-2 py-1`}
                          >
                            {provider.name}
                          </Badge>
                          <div className="text-xs text-muted-foreground">
                            {modelsInProvider.length} model{modelsInProvider.length !== 1 ? 's' : ''}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {modelsInProvider.map((model) => (
                            <button
                              key={model.id}
                              type="button"
                              onClick={() => handleModelSelect(model.id)}
                              className="p-3 rounded-lg border border-border hover:border-border/70 bg-background hover:bg-muted/50 transition-all text-left"
                            >
                              <div className="font-medium text-sm text-foreground">
                                {model.name}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {model.description}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {filteredModels.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">No models found matching your search.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Share Link (Optional) */}
          <div className="bg-card border border-border rounded-lg p-6">
            <Label htmlFor="shareLink" className="text-base font-bold text-foreground uppercase tracking-wide mb-3 block">
              Share Link (Optional)
            </Label>
            <Input
              id="shareLink"
              type="url"
              placeholder="https://chat.openai.com/share/..."
              value={shareLink}
              onChange={(e) => setShareLink(e.target.value)}
              className="text-base"
            />
            <div className="mt-2 text-sm text-muted-foreground">
              Link to the original conversation for reference
            </div>
          </div>

          {/* Tags */}
          <div className="bg-card border border-border rounded-lg p-6">
            <Label className="text-base font-bold text-foreground uppercase tracking-wide mb-3 block">
              Tags * (1-5 tags)
            </Label>
            
            {/* Current Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {tags.map((tag) => (
                  <Badge 
                    key={tag} 
                    variant="secondary" 
                    className="text-sm px-3 py-1 font-medium"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}

            {/* Add New Tag */}
            {tags.length < 5 && (
              <div className="flex gap-2 mb-4">
                <Input
                  placeholder="Add a tag..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddTag(newTag)
                    }
                  }}
                  className="flex-1"
                  maxLength={30}
                />
                <Button
                  type="button"
                  onClick={() => handleAddTag(newTag)}
                  disabled={!newTag.trim()}
                  size="sm"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Suggested Tags */}
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-2">Suggested tags:</div>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_TAGS
                  .filter(tag => !tags.includes(tag))
                  .slice(0, 12)
                  .map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleAddTag(tag)}
                      disabled={tags.length >= 5}
                      className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground rounded border border-border/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      + {tag}
                    </button>
                  ))}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-4 pt-4">
            <Link href="/">
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </Link>
            <Button 
              type="submit" 
              disabled={!isValid || isSubmitting}
              className="min-w-32"
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Submit Conversation
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}