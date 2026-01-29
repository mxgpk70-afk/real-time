"use client"

import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Clipboard } from "lucide-react"

export function IntegrationSnippet() {
  const { toast } = useToast()
  const snippet = `<script async src="https://your-domain.com/tracker.js"></script>`

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet)
    toast({
      title: "Copied to clipboard!",
      description: "You can now paste the snippet into your website's <head>.",
    })
  }

  return (
    <div className="relative">
      <pre className="text-xs bg-muted/50 p-2 rounded-md overflow-x-auto">
        <code>{snippet}</code>
      </pre>
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-1 right-1 h-6 w-6"
        onClick={handleCopy}
      >
        <Clipboard className="h-3 w-3" />
        <span className="sr-only">Copy</span>
      </Button>
    </div>
  )
}
