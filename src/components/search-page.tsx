"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ConversationCard } from "@/components/conversation-card"
import { Search, Filter, X, TrendingUp, Clock, Star } from "lucide-react"

// Mock data - same as homepage plus more for search demo
const allConversations = [
  {
    id: "1",
    input: "How do I implement a binary search algorithm in Python?",
    output: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
    model: "Claude Sonnet",
    voteCount: 12,
    userName: "developer_alex",
    createdAt: "2h ago",
    tags: ["python", "algorithm", "binary-search", "programming"],
    hasUserVoted: null
  },
  {
    id: "2", 
    input: "Difference between async/await and Promises in JavaScript?",
    output: `Promises use .then() chains while async/await makes code look synchronous. Async/await is syntactic sugar over Promises with better error handling via try/catch blocks. Example: const data = await fetchData() vs fetchData().then(data => ...)`,
    model: "ChatGPT-4",
    voteCount: 8,
    userName: "js_ninja",
    createdAt: "4h ago",
    tags: ["javascript", "async", "promises", "web-dev"],
    hasUserVoted: "up" as const,
    shareLink: "https://chat.openai.com/share/abc123-def456"
  },
  {
    id: "3",
    input: "What are the benefits of using TypeScript over JavaScript?",
    output: `TypeScript provides static type checking, better IDE support, improved refactoring capabilities, and serves as living documentation. Tradeoffs include additional build step and learning curve.`,
    model: "Gemini Pro",
    voteCount: 15,
    userName: "typescript_fan",
    createdAt: "6h ago",
    tags: ["typescript", "javascript", "web-dev"],
    hasUserVoted: null
  },
  {
    id: "4",
    input: "Best practices for React component optimization?",
    output: `Use React.memo for preventing unnecessary rerenders, useMemo for expensive calculations, useCallback for function references, and React.lazy for code splitting. Profile with React DevTools.`,
    model: "Claude Opus",
    voteCount: 23,
    userName: "react_pro",
    createdAt: "1h ago",
    tags: ["react", "optimization"],
    hasUserVoted: null
  },
  {
    id: "5",
    input: "How to center a div in CSS?",
    output: `Modern way: display: flex; justify-content: center; align-items: center; Alternative: display: grid; place-items: center; Old school: margin: 0 auto (horizontal only)`,
    model: "ChatGPT-3.5 Turbo",
    voteCount: 5,
    userName: "css_newbie",
    createdAt: "3h ago",
    tags: ["css", "layout", "flexbox"],
    hasUserVoted: null
  },
  {
    id: "6",
    input: "Docker container vs virtual machine differences?",
    output: `Containers share the host OS kernel while VMs include full OS. Containers are lighter, faster startup, better resource efficiency. VMs provide stronger isolation but higher overhead.`,
    model: "Gemini Ultra",
    voteCount: 19,
    userName: "devops_guru",
    createdAt: "5h ago",
    tags: ["docker", "devops"],
    hasUserVoted: "up" as const
  },
  {
    id: "7",
    input: "SQL query to find duplicate records?",
    output: `SELECT column_name, COUNT(*) FROM table_name GROUP BY column_name HAVING COUNT(*) > 1; This groups by the column and shows only groups with more than one record.`,
    model: "Other",
    voteCount: 7,
    userName: "sql_master",
    createdAt: "7h ago",
    tags: ["sql", "database", "queries"],
    hasUserVoted: null
  },
  {
    id: "8",
    input: "Git workflow for team collaboration?",
    output: `Use feature branches: git checkout -b feature/name, make changes, git add ., git commit -m "message", git push origin feature/name, create PR/MR, review, merge to main.`,
    model: "ChatGPT-4 Turbo",
    voteCount: 11,
    userName: "team_lead",
    createdAt: "8h ago",
    tags: ["git", "workflow", "collaboration"],
    hasUserVoted: null
  },
  {
    id: "9",
    input: "Python list comprehension vs for loops performance?",
    output: `List comprehensions are generally faster and more Pythonic. [x*2 for x in range(10)] vs traditional for loop. Use comprehensions for simple operations, for loops when logic is complex or you need intermediate variables.`,
    model: "Claude Sonnet",
    voteCount: 6,
    userName: "python_dev",
    createdAt: "9h ago",
    tags: ["python", "optimization"],
    hasUserVoted: null
  },
  {
    id: "10",
    input: "REST API design best practices?",
    output: `Use proper HTTP methods (GET, POST, PUT, DELETE), meaningful URLs (/users/123), status codes (200, 404, 500), versioning (/v1/api), authentication, rate limiting, and consistent JSON response format.`,
    model: "Gemini Pro",
    voteCount: 14,
    userName: "api_expert",
    createdAt: "10h ago",
    tags: ["api", "backend"],
    hasUserVoted: null
  },
  {
    id: "11",
    input: "MongoDB vs PostgreSQL comparison?",
    output: `MongoDB: NoSQL, flexible schema, good for unstructured data, horizontal scaling. PostgreSQL: SQL, ACID compliance, complex queries, better for structured data with relationships, strong consistency.`,
    model: "ChatGPT-4",
    voteCount: 9,
    userName: "db_admin",
    createdAt: "11h ago",
    tags: ["database", "nosql"],
    hasUserVoted: null
  },
  {
    id: "12",
    input: "Kubernetes basics for beginners?",
    output: `Container orchestration platform. Manages pods (groups of containers), services (networking), deployments (app management). kubectl for CLI. Handles scaling, load balancing, rolling updates automatically.`,
    model: "Other",
    voteCount: 18,
    userName: "k8s_guru",
    createdAt: "12h ago",
    tags: ["kubernetes", "devops"],
    hasUserVoted: "up" as const
  }
];

const AI_MODELS = [
  "ChatGPT-4",
  "ChatGPT-4 Turbo", 
  "ChatGPT-3.5 Turbo",
  "Claude Opus",
  "Claude Sonnet",
  "Gemini Pro",
  "Gemini Ultra",
  "Other"
]

const SORT_OPTIONS = [
  { value: "relevance", label: "Most Relevant", icon: Star },
  { value: "votes", label: "Top Voted", icon: TrendingUp },
  { value: "recent", label: "Most Recent", icon: Clock },
]

// Intelligent search function with fuzzy matching and contextual search
function intelligentSearch(conversations: typeof allConversations, query: string) {
  if (!query.trim()) return conversations

  const searchTerms = query.toLowerCase().split(/\s+/).filter(term => term.length > 0)
  
  return conversations.map(conversation => {
    let score = 0
    const searchableText = `${conversation.input} ${conversation.output} ${conversation.tags.join(' ')} ${conversation.model}`.toLowerCase()
    
    // Exact phrase matching (highest score)
    if (searchableText.includes(query.toLowerCase())) {
      score += 100
    }
    
    // Individual term matching
    searchTerms.forEach(term => {
      // Exact word match
      if (searchableText.includes(` ${term} `) || searchableText.startsWith(term) || searchableText.endsWith(term)) {
        score += 50
      }
      // Partial word match
      else if (searchableText.includes(term)) {
        score += 25
      }
      // Tag exact match (bonus)
      if (conversation.tags.some(tag => tag.toLowerCase() === term)) {
        score += 30
      }
      // Model match (bonus)
      if (conversation.model.toLowerCase().includes(term)) {
        score += 20
      }
    })
    
    // Contextual bonuses
    if (searchTerms.some(term => 
      ['algorithm', 'data structure', 'sort', 'search'].includes(term) &&
      ['python', 'javascript', 'programming'].some(lang => searchableText.includes(lang))
    )) {
      score += 15
    }
    
    // Fuzzy matching for common misspellings/synonyms
    const synonyms: Record<string, string[]> = {
      'js': ['javascript'],
      'py': ['python'],
      'ts': ['typescript'],
      'db': ['database'],
      'api': ['rest', 'endpoint'],
      'algo': ['algorithm'],
      'func': ['function'],
      'async': ['asynchronous', 'promise'],
    }
    
    searchTerms.forEach(term => {
      Object.entries(synonyms).forEach(([key, values]) => {
        if (term === key && values.some(synonym => searchableText.includes(synonym))) {
          score += 20
        }
        if (values.includes(term) && searchableText.includes(key)) {
          score += 20
        }
      })
    })
    
    return { ...conversation, searchScore: score }
  })
  .filter(conv => conv.searchScore > 0)
  .sort((a, b) => b.searchScore - a.searchScore)
}

export function SearchPage() {
  const [query, setQuery] = useState("")
  const [selectedModels, setSelectedModels] = useState<string[]>([])
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("relevance")
  const [showFilters, setShowFilters] = useState(false)

  // Get all unique tags from conversations
  const allTags = useMemo(() => {
    const tagSet = new Set<string>()
    allConversations.forEach(conv => conv.tags.forEach(tag => tagSet.add(tag)))
    return Array.from(tagSet).sort()
  }, [])

  // Intelligent search with filters
  const searchResults = useMemo(() => {
    let results = intelligentSearch(allConversations, query)
    
    // Apply model filter
    if (selectedModels.length > 0) {
      results = results.filter(conv => selectedModels.includes(conv.model))
    }
    
    // Apply tag filter
    if (selectedTags.length > 0) {
      results = results.filter(conv => 
        selectedTags.some(tag => conv.tags.includes(tag))
      )
    }
    
    // Apply sorting
    if (sortBy === "votes") {
      results = results.sort((a, b) => b.voteCount - a.voteCount)
    } else if (sortBy === "recent") {
      results = results.sort((a, b) => {
        const aHours = parseInt(a.createdAt.replace('h ago', ''))
        const bHours = parseInt(b.createdAt.replace('h ago', ''))
        return aHours - bHours
      })
    }
    // relevance is already sorted by search score
    
    return results
  }, [query, selectedModels, selectedTags, sortBy])

  const toggleModel = (model: string) => {
    setSelectedModels(prev => 
      prev.includes(model) 
        ? prev.filter(m => m !== model)
        : [...prev, model]
    )
  }

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const clearFilters = () => {
    setSelectedModels([])
    setSelectedTags([])
    setSortBy("relevance")
  }

  const hasActiveFilters = selectedModels.length > 0 || selectedTags.length > 0 || sortBy !== "relevance"

  return (
    <div className="w-full min-h-screen bg-background">
      <div className="w-full px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-foreground">Search AI Conversations</h1>
          <p className="text-muted-foreground text-base">
            Find solutions, compare AI responses, and discover insights
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for algorithms, React optimization, Python tips..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-20 h-12 text-base"
            />
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
                  !
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Filters</h3>
              {hasActiveFilters && (
                <Button onClick={clearFilters} variant="outline" size="sm">
                  <X className="h-4 w-4 mr-2" />
                  Clear all
                </Button>
              )}
            </div>

            <div className="space-y-4">
              {/* Sort Options */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Sort by</label>
                <div className="flex gap-2 flex-wrap">
                  {SORT_OPTIONS.map(option => (
                    <Button
                      key={option.value}
                      onClick={() => setSortBy(option.value)}
                      variant={sortBy === option.value ? "default" : "outline"}
                      size="sm"
                      className="h-8"
                    >
                      <option.icon className="h-3 w-3 mr-1" />
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Model Filter */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">AI Models</label>
                <div className="flex gap-2 flex-wrap">
                  {AI_MODELS.map(model => (
                    <Button
                      key={model}
                      onClick={() => toggleModel(model)}
                      variant={selectedModels.includes(model) ? "default" : "outline"}
                      size="sm"
                      className="h-8"
                    >
                      {model}
                      {selectedModels.includes(model) && (
                        <X className="h-3 w-3 ml-1" />
                      )}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Tags Filter */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Tags</label>
                <div className="flex gap-2 flex-wrap max-h-24 overflow-y-auto">
                  {allTags.map(tag => (
                    <Button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      variant={selectedTags.includes(tag) ? "default" : "outline"}
                      size="sm"
                      className="h-7 text-xs"
                    >
                      {tag}
                      {selectedTags.includes(tag) && (
                        <X className="h-3 w-3 ml-1" />
                      )}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">
              {query ? (
                <>Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;</>
              ) : (
                <>Showing {searchResults.length} conversation{searchResults.length !== 1 ? 's' : ''}</>
              )}
            </p>
            {hasActiveFilters && (
              <div className="flex gap-1">
                {selectedModels.map(model => (
                  <Badge key={model} variant="secondary" className="text-xs">
                    {model}
                  </Badge>
                ))}
                {selectedTags.map(tag => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          {searchResults.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              {...conversation}
            />
          ))}
        </div>

        {/* No Results */}
        {searchResults.length === 0 && query && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No conversations found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or removing some filters
            </p>
            <Button onClick={() => setQuery("")} variant="outline">
              Clear search
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}