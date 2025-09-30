import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ConversationNotFound() {
  return (
    <div className="w-full min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4">
        <h1 className="text-4xl font-bold text-foreground mb-4">404</h1>
        <h2 className="text-xl font-semibold text-foreground mb-4">Conversation Not Found</h2>
        <p className="text-muted-foreground mb-8">
          The conversation you&apos;re looking for doesn&apos;t exist or may have been removed.
        </p>
        <Link href="/">
          <Button className="inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to conversations
          </Button>
        </Link>
      </div>
    </div>
  )
}