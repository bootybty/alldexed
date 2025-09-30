import { ConversationDetail } from "@/components/conversation-detail"
import { notFound } from "next/navigation"

// Mock data - includes test conversations
const mockConversations = [
  // Regular single exchange conversation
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
  // Multi-turn conversation created with turn-by-turn builder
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
  // Multi-turn conversation created with paste & segment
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

interface ConversationPageProps {
  params: Promise<{ id: string }>
}

export default async function ConversationPage({ params }: ConversationPageProps) {
  const { id } = await params
  
  const conversation = mockConversations.find(c => c.id === id)
  
  if (!conversation) {
    notFound()
  }

  return <ConversationDetail conversation={conversation} />
}