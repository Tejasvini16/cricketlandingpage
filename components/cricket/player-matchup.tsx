import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Swords, TrendingUp, Target, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const players = {
  player1: {
    name: "Virat Kohli",
    team: "India",
    flag: "🇮🇳",
    avatar: "VK",
    role: "Batsman",
    stats: {
      matches: 538,
      runs: 26820,
      average: 53.68,
      centuries: 80,
      highestScore: 254,
    },
  },
  player2: {
    name: "Steve Smith",
    team: "Australia",
    flag: "🇦🇺",
    avatar: "SS",
    role: "Batsman",
    stats: {
      matches: 312,
      runs: 16540,
      average: 55.13,
      centuries: 45,
      highestScore: 239,
    },
  },
}

const statLabels = [
  { key: "matches", label: "Matches", icon: Star },
  { key: "runs", label: "Runs", icon: TrendingUp },
  { key: "average", label: "Average", icon: Target },
  { key: "centuries", label: "100s", icon: Star },
  { key: "highestScore", label: "Highest", icon: TrendingUp },
]

export function PlayerMatchup() {
  return (
    <Card className="border-0 shadow-xl overflow-hidden">
      {/* Header with gradient */}
      <CardHeader className="pb-4 bg-gradient-to-r from-primary/5 via-transparent to-accent/5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Swords className="w-4 h-4 text-primary" />
            </div>
            Player Matchup
          </CardTitle>
          <Badge variant="secondary" className="font-medium">Head to Head</Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {/* Players */}
        <div className="flex items-center justify-between py-6">
          {/* Player 1 */}
          <div className="flex-1 text-center">
            <div className="relative inline-block">
              <Avatar className="w-24 h-24 ring-4 ring-primary/20 shadow-xl">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=virat`} />
                <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground text-2xl font-bold">
                  {players.player1.avatar}
                </AvatarFallback>
              </Avatar>
              <span className="absolute -bottom-1 -right-1 text-2xl">{players.player1.flag}</span>
            </div>
            <h3 className="font-bold text-lg mt-3">{players.player1.name}</h3>
            <p className="text-sm text-muted-foreground">{players.player1.role}</p>
          </div>

          {/* VS */}
          <div className="px-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center shadow-inner">
              <span className="font-black text-lg text-muted-foreground">VS</span>
            </div>
          </div>

          {/* Player 2 */}
          <div className="flex-1 text-center">
            <div className="relative inline-block">
              <Avatar className="w-24 h-24 ring-4 ring-accent/20 shadow-xl">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=steve`} />
                <AvatarFallback className="bg-gradient-to-br from-accent to-accent/80 text-accent-foreground text-2xl font-bold">
                  {players.player2.avatar}
                </AvatarFallback>
              </Avatar>
              <span className="absolute -bottom-1 -right-1 text-2xl">{players.player2.flag}</span>
            </div>
            <h3 className="font-bold text-lg mt-3">{players.player2.name}</h3>
            <p className="text-sm text-muted-foreground">{players.player2.role}</p>
          </div>
        </div>

        {/* Stats Comparison */}
        <div className="space-y-3 bg-muted/30 rounded-2xl p-4">
          {statLabels.map((stat) => {
            const p1Value = players.player1.stats[stat.key as keyof typeof players.player1.stats]
            const p2Value = players.player2.stats[stat.key as keyof typeof players.player2.stats]
            const p1Wins = p1Value > p2Value
            const p2Wins = p2Value > p1Value

            return (
              <div key={stat.key} className="flex items-center gap-3">
                <div className={`flex-1 flex items-center justify-end gap-2 ${p1Wins ? "" : "opacity-60"}`}>
                  {p1Wins && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  <span className={`font-mono font-bold text-base ${p1Wins ? "text-primary" : ""}`}>
                    {typeof p1Value === "number" ? p1Value.toLocaleString() : p1Value}
                  </span>
                </div>
                <div className="w-24 text-center">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{stat.label}</span>
                </div>
                <div className={`flex-1 flex items-center gap-2 ${p2Wins ? "" : "opacity-60"}`}>
                  <span className={`font-mono font-bold text-base ${p2Wins ? "text-accent" : ""}`}>
                    {typeof p2Value === "number" ? p2Value.toLocaleString() : p2Value}
                  </span>
                  {p2Wins && <div className="w-1.5 h-1.5 rounded-full bg-accent" />}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
