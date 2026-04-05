"use client"

import { Play, Volume2, Maximize2, Settings, Pause, SkipBack, SkipForward } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"

const matchData = {
  team1: { name: "India", code: "IND", score: "287/4", overs: "42.3", flag: "🇮🇳" },
  team2: { name: "Australia", code: "AUS", score: "Yet to bat", overs: "", flag: "🇦🇺" },
  status: "Live",
  venue: "Melbourne Cricket Ground",
  series: "Border-Gavaskar Trophy 2026",
  viewers: "2.4M",
}

const batters = [
  { name: "V Kohli*", runs: 89, balls: 102, fours: 8, sixes: 2, sr: "87.25" },
  { name: "R Sharma", runs: 67, balls: 78, fours: 7, sixes: 1, sr: "85.90" },
]

const bowlers = [
  { name: "P Cummins", overs: "9", maidens: 1, runs: 42, wickets: 2, economy: "4.67" },
  { name: "M Starc", overs: "10", maidens: 0, runs: 58, wickets: 1, economy: "5.80" },
]

const recentBalls = ["4", "0", "1", "W", "2", "●"]

export function LiveMatchCard() {
  const [isPlaying, setIsPlaying] = useState(true)

  return (
    <Card className="overflow-hidden border-0 shadow-xl bg-card">
      <CardContent className="p-0">
        <div className="grid lg:grid-cols-5 gap-0">
          {/* Video Player Section */}
          <div className="lg:col-span-3 relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="aspect-video relative overflow-hidden">
              {/* Stadium background pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.8)_100%)]" />
                <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
                  <ellipse cx="200" cy="100" rx="180" ry="80" fill="none" stroke="rgba(34,139,34,0.4)" strokeWidth="1" />
                  <ellipse cx="200" cy="100" rx="120" ry="50" fill="none" stroke="rgba(34,139,34,0.3)" strokeWidth="1" />
                  <ellipse cx="200" cy="100" rx="60" ry="25" fill="none" stroke="rgba(34,139,34,0.3)" strokeWidth="1" />
                  <circle cx="200" cy="100" r="4" fill="rgba(34,139,34,0.5)" />
                  <line x1="200" y1="75" x2="200" y2="125" stroke="rgba(34,139,34,0.3)" strokeWidth="1" />
                </svg>
              </div>

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  size="lg"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="rounded-full w-20 h-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 shadow-2xl transition-all hover:scale-110"
                >
                  {isPlaying ? (
                    <Pause className="w-10 h-10 text-white fill-white" />
                  ) : (
                    <Play className="w-10 h-10 text-white fill-white ml-1" />
                  )}
                </Button>
              </div>
              
              {/* Live Badge & Viewers */}
              <div className="absolute top-4 left-4 flex items-center gap-3">
                <Badge className="bg-live/90 text-white px-3 py-1.5 text-sm font-semibold shadow-lg backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-white mr-2 animate-pulse" />
                  LIVE
                </Badge>
                <Badge variant="secondary" className="bg-black/40 text-white border-0 backdrop-blur-sm">
                  {matchData.viewers} watching
                </Badge>
              </div>

              {/* Match Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent pt-16 pb-4 px-4">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-4 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-3xl">{matchData.team1.flag}</span>
                        <div>
                          <span className="font-bold text-white text-xl">{matchData.team1.code}</span>
                          <span className="font-mono text-2xl font-bold text-white ml-3">{matchData.team1.score}</span>
                        </div>
                      </div>
                      <span className="text-white/50 text-sm">({matchData.team1.overs} ov)</span>
                    </div>
                    <p className="text-white/60 text-sm">{matchData.series}</p>
                    <p className="text-white/40 text-xs">{matchData.venue}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-3xl">{matchData.team2.flag}</span>
                      <span className="font-bold text-white/60 text-lg">{matchData.team2.code}</span>
                    </div>
                    <p className="text-white/40 text-sm">Yet to bat</p>
                  </div>
                </div>

                {/* Video Progress Bar */}
                <div className="mt-4 flex items-center gap-3">
                  <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/10 h-8 w-8">
                    <SkipBack className="w-4 h-4" />
                  </Button>
                  <Progress value={65} className="flex-1 h-1 bg-white/20" />
                  <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/10 h-8 w-8">
                    <SkipForward className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Video Controls */}
              <div className="absolute bottom-4 right-4 flex items-center gap-1">
                <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 h-8 w-8">
                  <Volume2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 h-8 w-8">
                  <Settings className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 h-8 w-8">
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Scorecard Section */}
          <div className="lg:col-span-2 p-5 bg-card flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg">Live Scorecard</h3>
              <Badge variant="outline" className="text-xs font-medium">1st Innings</Badge>
            </div>
            
            {/* Batting */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Batting</h4>
                <span className="text-xs text-muted-foreground">R (B) SR</span>
              </div>
              <div className="space-y-2">
                {batters.map((player, i) => (
                  <div 
                    key={i} 
                    className="flex items-center justify-between text-sm bg-gradient-to-r from-muted/80 to-muted/40 rounded-xl p-3 border border-border/50"
                  >
                    <div className="flex items-center gap-2">
                      {player.name.includes("*") && (
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      )}
                      <span className="font-semibold">{player.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono font-bold text-base">{player.runs}</span>
                      <span className="text-xs text-muted-foreground w-8">({player.balls})</span>
                      <span className="text-xs text-muted-foreground w-12 text-right">{player.sr}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bowling */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Bowling</h4>
                <span className="text-xs text-muted-foreground">O-M-R-W</span>
              </div>
              <div className="space-y-2">
                {bowlers.map((player, i) => (
                  <div 
                    key={i} 
                    className="flex items-center justify-between text-sm bg-gradient-to-r from-muted/80 to-muted/40 rounded-xl p-3 border border-border/50"
                  >
                    <span className="font-semibold">{player.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-muted-foreground text-xs">
                        {player.overs}-{player.maidens}-{player.runs}-
                      </span>
                      <span className="font-mono font-bold">{player.wickets}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Deliveries */}
            <div className="mt-auto">
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">This Over</h4>
              <div className="flex items-center gap-2">
                {recentBalls.map((ball, i) => (
                  <span
                    key={i}
                    className={`
                      w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold
                      transition-all hover:scale-110
                      ${ball === "4" ? "bg-primary text-primary-foreground shadow-md shadow-primary/30" : ""}
                      ${ball === "6" ? "bg-accent text-accent-foreground shadow-md shadow-accent/30" : ""}
                      ${ball === "W" ? "bg-destructive text-destructive-foreground shadow-md shadow-destructive/30" : ""}
                      ${ball === "●" ? "bg-muted text-muted-foreground border-2 border-dashed border-border" : ""}
                      ${!["4", "6", "W", "●"].includes(ball) ? "bg-secondary text-secondary-foreground" : ""}
                    `}
                  >
                    {ball}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
