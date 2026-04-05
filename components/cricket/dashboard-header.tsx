"use client"

import { Bell, Search, Menu, ChevronDown, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navItems = [
  { label: "Live", isLive: true },
  { label: "Matches" },
  { label: "Series" },
  { label: "Teams" },
  { label: "Stats" },
  { label: "Fantasy" },
]

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto px-4">
        {/* Top bar with live match ticker */}
        <div className="hidden md:flex items-center justify-center gap-6 py-2 border-b border-border/30 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Radio className="w-3 h-3 text-live animate-pulse" />
            <span className="font-medium">3 Live Matches</span>
          </div>
          <div className="flex items-center gap-4 overflow-hidden">
            {[
              { teams: "IND vs AUS", score: "287/4" },
              { teams: "ENG vs NZ", score: "156/2" },
              { teams: "SA vs PAK", score: "89/1" },
            ].map((match, i) => (
              <div key={i} className="flex items-center gap-2 whitespace-nowrap">
                <span className="font-medium text-foreground">{match.teams}</span>
                <span className="text-muted-foreground">{match.score}</span>
                {i < 2 && <span className="text-border">|</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Main header */}
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="lg:hidden -ml-2">
              <Menu className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md shadow-primary/20">
                <span className="text-primary-foreground font-bold text-lg">C</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-xl tracking-tight">CricStream</span>
                <Badge variant="secondary" className="ml-2 text-[10px] px-1.5 py-0 font-medium">
                  PRO
                </Badge>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                size="sm"
                className={`
                  relative font-medium
                  ${item.isLive 
                    ? "text-primary hover:text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                  }
                `}
              >
                {item.isLive && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-live animate-pulse" />
                )}
                {item.label}
              </Button>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  More
                  <ChevronDown className="w-3.5 h-3.5 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>News</DropdownMenuItem>
                <DropdownMenuItem>Videos</DropdownMenuItem>
                <DropdownMenuItem>Rankings</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-foreground transition-colors" />
              <Input
                placeholder="Search matches, teams, players..."
                className="pl-10 w-72 bg-muted/50 border-transparent focus:border-border focus:bg-background transition-all"
              />
            </div>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-live ring-2 ring-card" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="w-8 h-8 ring-2 ring-border/50 hover:ring-primary/50 transition-colors">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">U</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
