"use client"

import { useState } from "react"
import { Send, MessageCircle, BarChart3, Heart, ThumbsUp, Flame } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const chatMessages = [
  { id: 1, user: "CricketFan99", message: "What a shot by Kohli!", time: "2m ago", avatar: "CF", reaction: "fire" },
  { id: 2, user: "AussieFan", message: "Cummins needs to bowl a yorker here", time: "3m ago", avatar: "AF", reaction: null },
  { id: 3, user: "IndianPride", message: "King Kohli in form today", time: "4m ago", avatar: "IP", reaction: "heart" },
  { id: 4, user: "SportzLover", message: "This partnership is building nicely", time: "5m ago", avatar: "SL", reaction: null },
  { id: 5, user: "TestCricket", message: "Classic test match batting!", time: "6m ago", avatar: "TC", reaction: "like" },
  { id: 6, user: "MCGFan", message: "The atmosphere here is electric!", time: "7m ago", avatar: "MF", reaction: "fire" },
]

const polls = [
  {
    question: "Who will win this match?",
    totalVotes: 12453,
    options: [
      { label: "India", votes: 65, color: "bg-primary" },
      { label: "Australia", votes: 35, color: "bg-accent" },
    ],
  },
  {
    question: "Man of the Match prediction?",
    totalVotes: 8721,
    options: [
      { label: "V Kohli", votes: 48, color: "bg-primary" },
      { label: "R Sharma", votes: 32, color: "bg-chart-3" },
      { label: "P Cummins", votes: 20, color: "bg-accent" },
    ],
  },
]

const quickReactions = [
  { icon: ThumbsUp, label: "Like" },
  { icon: Heart, label: "Love" },
  { icon: Flame, label: "Fire" },
]

export function LiveChat() {
  const [message, setMessage] = useState("")

  return (
    <Card className="h-full border-0 shadow-xl bg-card flex flex-col">
      <CardHeader className="pb-3 border-b">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold">Live Interaction</CardTitle>
          <Badge variant="secondary" className="text-xs">1.2K online</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-1 flex flex-col min-h-0">
        <Tabs defaultValue="chat" className="flex-1 flex flex-col min-h-0">
          <TabsList className="w-full rounded-none border-b bg-transparent h-12 p-0 shrink-0">
            <TabsTrigger
              value="chat"
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none font-medium"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat
            </TabsTrigger>
            <TabsTrigger
              value="polls"
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none font-medium"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Polls
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="flex-1 flex flex-col m-0 min-h-0">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className="flex items-start gap-3 group">
                    <Avatar className="w-9 h-9 ring-2 ring-border/50">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.user}`} />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                        {msg.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-sm">{msg.user}</span>
                        <span className="text-[11px] text-muted-foreground">{msg.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-foreground/80">{msg.message}</p>
                        {msg.reaction && (
                          <span className="text-xs">
                            {msg.reaction === "fire" && "🔥"}
                            {msg.reaction === "heart" && "❤️"}
                            {msg.reaction === "like" && "👍"}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Reactions */}
            <div className="px-4 py-2 border-t border-border/50 bg-muted/30 shrink-0">
              <div className="flex items-center gap-2">
                {quickReactions.map((reaction) => (
                  <Button
                    key={reaction.label}
                    variant="ghost"
                    size="sm"
                    className="h-8 px-3 text-muted-foreground hover:text-foreground"
                  >
                    <reaction.icon className="w-4 h-4 mr-1.5" />
                    <span className="text-xs">{reaction.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t shrink-0">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 bg-muted/50 border-transparent focus:border-border"
                />
                <Button size="icon" className="shrink-0 shadow-md">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="polls" className="flex-1 m-0 overflow-auto">
            <div className="p-4 space-y-6">
              {polls.map((poll, index) => (
                <div key={index} className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm">{poll.question}</h4>
                    <Badge variant="outline" className="text-[10px] shrink-0">
                      {poll.totalVotes.toLocaleString()} votes
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    {poll.options.map((option, i) => (
                      <button
                        key={i}
                        className="w-full relative overflow-hidden rounded-xl border border-border/50 p-4 text-left hover:border-primary/50 hover:shadow-md transition-all group"
                      >
                        <div
                          className={`absolute inset-0 ${option.color} opacity-10 group-hover:opacity-15 transition-opacity`}
                          style={{ width: `${option.votes}%` }}
                        />
                        <div className="relative flex items-center justify-between">
                          <span className="text-sm font-medium">{option.label}</span>
                          <span className="text-sm font-bold">{option.votes}%</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
