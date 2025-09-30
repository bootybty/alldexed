"use client"

import { useState, useEffect, useRef } from "react"
import { ConversationCard } from "@/components/conversation-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp, Filter, SortAsc } from "lucide-react"

// Mock data for demonstration
const mockConversations = [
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
    input: "Explain Docker containers vs virtual machines",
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
    input: "Python list comprehension vs for loops?",
    output: `List comprehensions are more Pythonic and often faster. [x*2 for x in range(10)] vs traditional for loop. Use when logic is simple, for loop when complex.`,
    model: "Claude Sonnet",
    voteCount: 6,
    userName: "python_dev",
    createdAt: "9h ago",
    tags: ["python", "optimization"],
    hasUserVoted: null
  },
  {
    id: "10",
    input: "REST API best practices?",
    output: `Use proper HTTP methods (GET, POST, PUT, DELETE), meaningful URLs, status codes, versioning, authentication, rate limiting, and consistent response format.`,
    model: "Gemini Pro",
    voteCount: 14,
    userName: "api_expert",
    createdAt: "10h ago",
    tags: ["api", "backend"],
    hasUserVoted: null
  },
  {
    id: "11",
    input: "MongoDB vs PostgreSQL?",
    output: `MongoDB: NoSQL, flexible schema, good for unstructured data. PostgreSQL: SQL, ACID compliance, complex queries, better for structured data with relationships.`,
    model: "ChatGPT-4",
    voteCount: 9,
    userName: "db_admin",
    createdAt: "11h ago",
    tags: ["database", "nosql"],
    hasUserVoted: null
  },
  {
    id: "12",
    input: "Kubernetes basics explanation?",
    output: `Container orchestration platform. Manages pods, services, deployments. kubectl for CLI. Handles scaling, load balancing, rolling updates automatically.`,
    model: "Other",
    voteCount: 18,
    userName: "k8s_guru",
    createdAt: "12h ago",
    tags: ["kubernetes", "devops"],
    hasUserVoted: "up" as const
  },
  // TEST CONVERSATIONS - Different submission modes
  {
    id: "test-single",
    input: "How do I create a REST API endpoint in Next.js App Router?",
    output: `To create a REST API endpoint in Next.js App Router:

1. Create a route.ts file in your app directory structure
2. Export named functions for HTTP methods (GET, POST, PUT, DELETE)
3. Use NextRequest and NextResponse for handling requests/responses

Example:
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ users: [] })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  // Process the data
  return NextResponse.json({ success: true })
}

The file structure determines the endpoint URL. File at app/api/users/route.ts creates /api/users endpoint.`,
    model: "Claude Sonnet",
    voteCount: 3,
    userName: "nextjs_learner",
    createdAt: "Just now",
    tags: ["nextjs", "api", "typescript", "backend"],
    hasUserVoted: null
  },
  {
    id: "test-multi-build",
    isMultiTurn: true,
    turns: [
      {
        id: "turn-1",
        type: "user" as const,
        content: "I'm trying to optimize my React app but it's still slow. What should I check first?"
      },
      {
        id: "turn-2", 
        type: "ai" as const,
        content: "Let's start with the basics. First, open your browser's DevTools and check the Performance tab. Run a performance profile while interacting with your slow components. Look for:\n\n1. Long-running JavaScript tasks\n2. Excessive re-renders\n3. Large bundle sizes\n\nAlso, install React Developer Tools extension and use the Profiler to identify which components are re-rendering unnecessarily.\n\nWhat specific parts of your app feel slow - initial load, interactions, or navigation?"
      },
      {
        id: "turn-3",
        type: "user" as const, 
        content: "The initial load is fine, but when I click buttons or type in forms, there's a noticeable delay. The React DevTools profiler shows a lot of components re-rendering."
      },
      {
        id: "turn-4",
        type: "ai" as const,
        content: "Ah, that's a classic unnecessary re-rendering issue! Here are the most effective fixes:\n\n1. **Wrap components with React.memo()**:\n```jsx\nconst MyComponent = React.memo(function MyComponent({ prop1, prop2 }) {\n  // component logic\n});\n```\n\n2. **Use useCallback for event handlers**:\n```jsx\nconst handleClick = useCallback(() => {\n  // handler logic\n}, [dependencies]);\n```\n\n3. **Use useMemo for expensive calculations**:\n```jsx\nconst expensiveValue = useMemo(() => {\n  return heavyCalculation(data);\n}, [data]);\n```\n\n4. **Check your state structure** - are you updating objects/arrays correctly with immutable patterns?\n\nStart with React.memo on your most frequently re-rendering components. Which components show up most in the profiler?"
      },
      {
        id: "turn-5",
        type: "user" as const,
        content: "Thanks! I see a UserList component that re-renders every time I type in a search box. I'll try React.memo on that first."
      },
      {
        id: "turn-6",
        type: "ai" as const,
        content: "Perfect choice! UserList is a classic candidate for React.memo. Also, make sure your search input is debounced to avoid triggering searches on every keystroke:\n\n```jsx\nimport { useMemo, useState, useEffect } from 'react';\n\nfunction useDebounce(value, delay) {\n  const [debouncedValue, setDebouncedValue] = useState(value);\n  \n  useEffect(() => {\n    const handler = setTimeout(() => setDebouncedValue(value), delay);\n    return () => clearTimeout(handler);\n  }, [value, delay]);\n  \n  return debouncedValue;\n}\n\n// In your component\nconst debouncedSearch = useDebounce(searchTerm, 300);\n```\n\nThis will dramatically reduce the number of re-renders. Let me know how it goes!"
      }
    ],
    model: "ChatGPT-4",
    voteCount: 7,
    userName: "react_optimizer",
    createdAt: "5 min ago",
    tags: ["react", "optimization", "performance", "debugging"],
    hasUserVoted: null
  },
  {
    id: "test-multi-paste",
    isMultiTurn: true,
    turns: [
      {
        id: "seg-1",
        type: "user" as const,
        content: "Can you help me understand Docker volumes? I'm confused about the difference between bind mounts and volumes."
      },
      {
        id: "seg-2",
        type: "ai" as const,
        content: "Great question! Docker has three main ways to persist data:\n\n**1. Volumes (Recommended)**\n- Managed by Docker\n- Stored in Docker's area (/var/lib/docker/volumes/)\n- Best performance\n- Works across platforms\n- Example: `docker run -v my-volume:/app/data nginx`\n\n**2. Bind Mounts**\n- Maps host directory directly\n- Full path required\n- Good for development\n- Example: `docker run -v /host/path:/container/path nginx`\n\n**3. tmpfs (Linux only)**\n- Stored in memory\n- Temporary data\n\nWhich use case are you trying to solve?"
      },
      {
        id: "seg-3", 
        type: "user" as const,
        content: "I want to persist my database data, but also be able to backup the files easily. Should I use volumes or bind mounts?"
      },
      {
        id: "seg-4",
        type: "ai" as const,
        content: "For database data persistence with easy backups, I'd recommend **Docker volumes** with a backup strategy:\n\n**Setup:**\n```bash\n# Create named volume\ndocker volume create db-data\n\n# Run database with volume\ndocker run -v db-data:/var/lib/mysql mysql:8\n```\n\n**Backup strategies:**\n\n1. **Volume backup to tar:**\n```bash\ndocker run --rm -v db-data:/data -v $(pwd):/backup ubuntu tar czf /backup/db-backup.tar.gz -C /data .\n```\n\n2. **Database-specific backup:**\n```bash\ndocker exec mysql-container mysqldump -u root -p database_name > backup.sql\n```\n\n3. **Copy to host for inspection:**\n```bash\ndocker cp container:/var/lib/mysql /host/path\n```\n\nVolumes give you better performance and Docker manages the lifecycle, while still allowing backups!"
      },
      {
        id: "seg-5",
        type: "user" as const,
        content: "Perfect! One more question - how do I see what's actually stored in a volume?"
      },
      {
        id: "seg-6",
        type: "ai" as const,
        content: "Great follow-up! Here are several ways to inspect volume contents:\n\n**1. Mount volume to a temporary container:**\n```bash\ndocker run --rm -it -v db-data:/data ubuntu ls -la /data\n```\n\n**2. Interactive exploration:**\n```bash\ndocker run --rm -it -v db-data:/data ubuntu bash\n# Now you're inside the container with the volume mounted at /data\n```\n\n**3. Check volume details:**\n```bash\ndocker volume inspect db-data\n# Shows mountpoint on host (but don't edit directly!)\n```\n\n**4. List all volumes:**\n```bash\ndocker volume ls\n```\n\n**5. Find volume usage:**\n```bash\ndocker system df -v\n```\n\nThe temporary container approach is safest - you can browse, copy files out, or even edit if needed without affecting the original container!"
      }
    ],
    model: "Claude Opus",
    voteCount: 12,
    userName: "docker_enthusiast", 
    createdAt: "15 min ago",
    tags: ["docker", "volumes", "devops", "data-persistence"],
    hasUserVoted: "up" as const
  }
];

type SortOption = 'latest' | 'popular' | 'oldest'
type ModelFilter = 'all' | string

export default function Home() {
  const [sortBy, setSortBy] = useState<SortOption>('latest')
  const [modelFilter, setModelFilter] = useState<ModelFilter>('all')
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false)
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false)

  const sortDropdownRef = useRef<HTMLDivElement>(null)
  const filterDropdownRef = useRef<HTMLDivElement>(null)

  // Get unique models for filter
  const uniqueModels = Array.from(new Set(mockConversations.map(c => c.model)))

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setSortDropdownOpen(false)
      }
      if (filterDropdownRef.current && !filterDropdownRef.current.contains(event.target as Node)) {
        setFilterDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Filter and sort conversations
  const filteredAndSortedConversations = mockConversations
    .filter(conversation => modelFilter === 'all' || conversation.model === modelFilter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.voteCount - a.voteCount
        case 'oldest':
          // Mock oldest sort by reversing the array
          return mockConversations.indexOf(a) - mockConversations.indexOf(b)
        case 'latest':
        default:
          // Mock latest sort (current order)
          return mockConversations.indexOf(b) - mockConversations.indexOf(a)
      }
    })

  return (
    <div className="w-full min-h-screen bg-background">
      <div className="w-full px-4 py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-foreground">AI Conversations</h1>
          <p className="text-muted-foreground text-base font-medium">
            Discover and share AI conversations across all models
          </p>
        </div>

        {/* Filter and Sort Controls */}
        <div className="mb-6 flex gap-3">
          {/* Sort Dropdown */}
          <div className="relative" ref={sortDropdownRef}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
              className="flex items-center gap-2 text-sm"
            >
              <SortAsc className="h-4 w-4" />
              Sort: {sortBy === 'latest' ? 'Latest' : sortBy === 'popular' ? 'Popular' : 'Oldest'}
              {sortDropdownOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
            
            {sortDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-10 min-w-48">
                <div className="p-2 space-y-1">
                  <button
                    onClick={() => {setSortBy('latest'); setSortDropdownOpen(false)}}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                      sortBy === 'latest' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    Latest First
                  </button>
                  <button
                    onClick={() => {setSortBy('popular'); setSortDropdownOpen(false)}}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                      sortBy === 'popular' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    Most Popular
                  </button>
                  <button
                    onClick={() => {setSortBy('oldest'); setSortDropdownOpen(false)}}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                      sortBy === 'oldest' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    Oldest First
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Model Filter Dropdown */}
          <div className="relative" ref={filterDropdownRef}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
              className="flex items-center gap-2 text-sm"
            >
              <Filter className="h-4 w-4" />
              {modelFilter === 'all' ? 'All Models' : modelFilter}
              {filterDropdownOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
            
            {filterDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-10 min-w-64">
                <div className="p-2 space-y-1 max-h-80 overflow-y-auto">
                  <button
                    onClick={() => {setModelFilter('all'); setFilterDropdownOpen(false)}}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center justify-between ${
                      modelFilter === 'all' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    <span>All Models</span>
                    <Badge variant="outline" className="text-xs">
                      {mockConversations.length}
                    </Badge>
                  </button>
                  {uniqueModels.map((model) => {
                    const count = mockConversations.filter(c => c.model === model).length
                    return (
                      <button
                        key={model}
                        onClick={() => {setModelFilter(model); setFilterDropdownOpen(false)}}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center justify-between ${
                          modelFilter === model 
                            ? 'bg-primary text-primary-foreground' 
                            : 'hover:bg-muted text-foreground'
                        }`}
                      >
                        <span>{model}</span>
                        <Badge variant="outline" className="text-xs">
                          {count}
                        </Badge>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            Showing {filteredAndSortedConversations.length} conversation{filteredAndSortedConversations.length !== 1 ? 's' : ''}
            {modelFilter !== 'all' && ` for ${modelFilter}`}
            {sortBy === 'popular' && ' sorted by popularity'}
            {sortBy === 'oldest' && ' sorted by oldest first'}
            {sortBy === 'latest' && ' sorted by latest first'}
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          {filteredAndSortedConversations.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              {...conversation}
            />
          ))}
        </div>

        {filteredAndSortedConversations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-base">
              No conversations found for the selected filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
