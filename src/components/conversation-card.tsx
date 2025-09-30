"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown, User, ExternalLink } from "lucide-react"
import Link from "next/link"

type ConversationTurn = {
  id: string
  type: 'user' | 'ai'
  content: string
}

interface ConversationCardProps {
  id: string
  // Single exchange fields (legacy)
  input?: string
  output?: string
  // Multi-turn fields (new)
  turns?: ConversationTurn[]
  isMultiTurn?: boolean
  // Common fields
  model: string
  voteCount: number
  userName: string
  createdAt: string
  tags: string[]
  hasUserVoted?: 'up' | 'down' | null
  shareLink?: string
}

const modelColors = {
  "ChatGPT-4": "bg-chart-1",
  "ChatGPT-4 Turbo": "bg-chart-1", 
  "ChatGPT-3.5 Turbo": "bg-chart-1",
  "Claude Opus": "bg-chart-2",
  "Claude Sonnet": "bg-chart-2",
  "Gemini Pro": "bg-chart-3",
  "Gemini Ultra": "bg-chart-3",
  "Other": "bg-chart-4"
}

export function ConversationCard({
  id,
  input,
  output,
  turns,
  isMultiTurn,
  model,
  voteCount,
  userName,
  createdAt,
  tags,
  hasUserVoted = null,
  shareLink
}: ConversationCardProps) {
  const modelColorClass = modelColors[model as keyof typeof modelColors] || modelColors.Other

  const handleVote = (e: React.MouseEvent, voteType: 'up' | 'down') => {
    e.preventDefault()
    e.stopPropagation()
    // Handle voting logic here
    console.log(`Voted ${voteType} on conversation ${id}`)
  }

  return (
    <Link href={`/conversation/${id}`} className="block w-full h-80 bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg hover:border-border/70 transition-all duration-200 cursor-pointer">
      {/* HEADER SECTION - Fixed 60px height */}
      <div className="h-16 p-3 border-b border-border/30 bg-card">
        {/* Model Badge + Voting Row - Fixed height */}
        <div className="h-6 flex items-center justify-between mb-2">
          {/* Model Badge - Fixed left side */}
          <div className="w-2/3">
            <Badge className={`
              ${modelColorClass} text-white 
              text-xs font-mono font-medium
              px-2 py-1 
              inline-block
              max-w-full
              truncate
            `}>
              {model}
            </Badge>
          </div>
          
          {/* Voting Buttons - Fixed right side */}
          <div className="w-1/3 flex items-center justify-end gap-1">
            <Button
              variant={hasUserVoted === 'up' ? 'default' : 'outline'}
              size="sm"
              className="h-6 w-6 p-0 flex-shrink-0"
              onClick={(e) => handleVote(e, 'up')}
            >
              <ChevronUp className="h-3 w-3" />
            </Button>
            <span className="text-xs font-semibold w-6 text-center flex-shrink-0">
              {voteCount}
            </span>
            <Button
              variant={hasUserVoted === 'down' ? 'default' : 'outline'}
              size="sm"
              className="h-6 w-6 p-0 flex-shrink-0"
              onClick={(e) => handleVote(e, 'down')}
            >
              <ChevronDown className="h-3 w-3" />
            </Button>
          </div>
        </div>
        
        {/* User Info Row - Fixed height */}
        <div className="h-4 flex items-center text-xs text-muted-foreground">
          <User className="h-3 w-3 flex-shrink-0 mr-2" />
          <span className="flex-1 truncate font-medium mr-2">{userName}</span>
          <span className="flex-shrink-0">• {createdAt}</span>
          {shareLink && (
            <>
              <span className="flex-shrink-0 mx-1">•</span>
              <button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  window.open(shareLink, '_blank')
                }}
                className="flex items-center gap-1 hover:text-foreground transition-colors flex-shrink-0"
                title="View original conversation"
              >
                <ExternalLink className="h-3 w-3" />
                <span className="text-[10px]">Source</span>
              </button>
            </>
          )}
        </div>
      </div>
      
      {/* CONTENT SECTION - Remaining height (320px - 64px = 256px) */}
      <div className="h-64 p-3 flex flex-col">
        
        {isMultiTurn && turns ? (
          /* Multi-turn conversation preview */
          <div className="flex-1 mb-3">
            <h4 className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wide flex items-center gap-1">
              💬 Conversation ({turns.length} turns)
            </h4>
            <div className="h-full overflow-hidden space-y-2">
              {turns.slice(0, 3).map((turn) => (
                <div key={turn.id} className="flex items-start gap-2">
                  <Badge 
                    variant={turn.type === 'user' ? 'default' : 'secondary'}
                    className="text-[9px] px-1 py-0.5 font-medium flex-shrink-0 mt-0.5"
                  >
                    {turn.type === 'user' ? '👤' : '🤖'}
                  </Badge>
                  <p className="text-xs leading-tight text-foreground line-clamp-2 flex-1 min-w-0">
                    {turn.content}
                  </p>
                </div>
              ))}
              {turns.length > 3 && (
                <div className="text-center">
                  <Badge variant="outline" className="text-[9px] px-1.5 py-0.5 text-muted-foreground">
                    +{turns.length - 3} more turns
                  </Badge>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Single exchange preview (legacy) */
          <>
            {/* INPUT SECTION - Fixed 48px */}
            <div className="h-12 mb-3">
              <h4 className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-wide">
                INPUT
              </h4>
              <div className="h-8 overflow-hidden">
                <p className="text-sm leading-tight text-foreground font-medium line-clamp-2">
                  {input}
                </p>
              </div>
            </div>

            {/* OUTPUT SECTION - Flexible middle area */}
            <div className="flex-1 mb-3 min-h-0">
              <h4 className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-wide">
                OUTPUT
              </h4>
              <div className="h-full bg-muted/80 border border-border/30 rounded-md p-2 overflow-hidden">
                <p className="text-xs leading-relaxed text-muted-foreground font-mono line-clamp-6 h-full overflow-hidden">
                  {output}
                </p>
              </div>
            </div>
          </>
        )}

        {/* TAGS SECTION - Fixed 24px at bottom */}
        <div className="h-6 flex items-center gap-1 overflow-hidden">
          {tags.slice(0, 2).map((tag) => (
            <Badge 
              key={tag} 
              variant="secondary" 
              className="text-xs px-1.5 py-0.5 font-medium truncate max-w-[40%] flex-shrink-0"
            >
              {tag}
            </Badge>
          ))}
          {tags.length > 2 && (
            <Badge 
              variant="outline" 
              className="text-xs px-1.5 py-0.5 font-medium text-muted-foreground flex-shrink-0"
            >
              +{tags.length - 2}
            </Badge>
          )}
        </div>
      </div>
    </Link>
  )
}