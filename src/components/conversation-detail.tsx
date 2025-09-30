"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown, User, Calendar, ArrowLeft, Share, Flag } from "lucide-react"
import Link from "next/link"

type ConversationTurn = {
  id: string
  type: 'user' | 'ai'
  content: string
}

interface ConversationDetailProps {
  conversation: {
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
  }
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

export function ConversationDetail({ conversation }: ConversationDetailProps) {
  const { input, output, turns, isMultiTurn, model, voteCount, userName, createdAt, tags, hasUserVoted } = conversation
  const modelColorClass = modelColors[model as keyof typeof modelColors] || modelColors.Other

  return (
    <div className="w-full min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header with back button */}
        <div className="mb-6">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to conversations
          </Link>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Badge className={`${modelColorClass} text-white text-sm font-mono font-medium px-3 py-1`}>
                {model}
              </Badge>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span className="font-medium">{userName}</span>
                <span>•</span>
                <Calendar className="h-4 w-4" />
                <span>{createdAt}</span>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Flag className="h-4 w-4 mr-2" />
                Report
              </Button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="space-y-8">
          {/* Conversation content - conditional based on type */}
          {isMultiTurn && turns ? (
            /* Multi-turn conversation display */
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-foreground uppercase tracking-wide">Multi-turn Conversation</h2>
                <div className="flex items-center gap-2">
                  <Button
                    variant={hasUserVoted === 'up' ? 'default' : 'outline'}
                    size="sm"
                    className="h-8 w-8 p-0"
                  >
                    <ChevronUp className="h-4 w-4" />
                  </Button>
                  <span className="text-sm font-semibold min-w-[2ch] text-center px-2">
                    {voteCount}
                  </span>
                  <Button
                    variant={hasUserVoted === 'down' ? 'default' : 'outline'}
                    size="sm"
                    className="h-8 w-8 p-0"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              {/* Conversation turns */}
              <div className="space-y-6">
                {turns.map((turn, index) => (
                  <div key={turn.id} className={`
                    flex gap-4 ${turn.type === 'ai' ? 'ml-8' : 'mr-8'}
                  `}>
                    {/* Avatar/Badge */}
                    <div className="flex-shrink-0">
                      <Badge 
                        variant={turn.type === 'user' ? 'default' : 'secondary'}
                        className="text-xs font-medium px-3 py-1"
                      >
                        {turn.type === 'user' ? '👤 User' : '🤖 AI'}
                      </Badge>
                    </div>
                    
                    {/* Message content */}
                    <div className="flex-1 min-w-0">
                      <div className={`
                        rounded-lg p-4 
                        ${turn.type === 'user' 
                          ? 'bg-primary/10 border border-primary/20' 
                          : 'bg-muted/50 border border-border/30'
                        }
                      `}>
                        <div className={`
                          text-sm leading-relaxed whitespace-pre-wrap
                          ${turn.type === 'user' 
                            ? 'text-foreground font-medium' 
                            : 'text-muted-foreground font-mono'
                          }
                        `}>
                          {turn.content}
                        </div>
                      </div>
                      
                      {/* Turn number */}
                      <div className="mt-2 text-xs text-muted-foreground">
                        Turn {index + 1}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Single exchange display (legacy) */
            <>
              {/* Input section */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-foreground uppercase tracking-wide">Input</h2>
                  <div className="flex items-center gap-2">
                    <Button
                      variant={hasUserVoted === 'up' ? 'default' : 'outline'}
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-semibold min-w-[2ch] text-center px-2">
                      {voteCount}
                    </span>
                    <Button
                      variant={hasUserVoted === 'down' ? 'default' : 'outline'}
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-foreground font-medium">
                  {input}
                </p>
              </div>

              {/* Output section */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-bold text-foreground uppercase tracking-wide mb-4">Output</h2>
                <div className="bg-muted/50 border border-border/30 rounded-md p-4">
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground font-mono">
                      {output}
                    </pre>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Tags section */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-base font-bold text-foreground uppercase tracking-wide mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge 
                  key={tag} 
                  variant="secondary" 
                  className="text-sm px-3 py-1 font-medium hover:bg-secondary/80 transition-colors cursor-pointer"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Related conversations (placeholder) */}
        <div className="mt-12 pt-8 border-t border-border">
          <h3 className="text-xl font-bold text-foreground mb-4">Related Conversations</h3>
          <p className="text-muted-foreground">Similar conversations will appear here...</p>
        </div>
      </div>
    </div>
  )
}