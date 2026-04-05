import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, Target, Zap, ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const categories = [
  {
    title: "Most Runs",
    icon: TrendingUp,
    iconColor: "text-primary",
    bgGradient: "from-primary/10 via-primary/5 to-transparent",
    accentColor: "bg-primary",
    unit: "runs",
    players: [
      { name: "Virat Kohli", team: "IND", flag: "🇮🇳", stat: 487, avatar: "virat", change: "+23" },
      { name: "Joe Root", team: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", stat: 423, avatar: "joe", change: "+45" },
      { name: "Kane Williamson", team: "NZ", flag: "🇳🇿", stat: 398, avatar: "kane", change: "+12" },
    ],
  },
  {
    title: "Most Wickets",
    icon: Target,
    iconColor: "text-accent",
    bgGradient: "from-accent/10 via-accent/5 to-transparent",
    accentColor: "bg-accent",
    unit: "wickets",
    players: [
      { name: "Jasprit Bumrah", team: "IND", flag: "🇮🇳", stat: 24, avatar: "bumrah", change: "+3" },
      { name: "Pat Cummins", team: "AUS", flag: "🇦🇺", stat: 21, avatar: "cummins", change: "+2" },
      { name: "Shaheen Afridi", team: "PAK", flag: "🇵🇰", stat: 19, avatar: "shaheen", change: "+1" },
    ],
  },
  {
    title: "Most Sixes",
    icon: Zap,
    iconColor: "text-chart-4",
    bgGradient: "from-chart-4/10 via-chart-4/5 to-transparent",
    accentColor: "bg-chart-4",
    unit: "sixes",
    players: [
      { name: "Rohit Sharma", team: "IND", flag: "🇮🇳", stat: 28, avatar: "rohit", change: "+4" },
      { name: "Glenn Maxwell", team: "AUS", flag: "🇦🇺", stat: 25, avatar: "maxwell", change: "+2" },
      { name: "Jos Buttler", team: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", stat: 22, avatar: "buttler", change: "+3" },
    ],
  },
]

export function LeadingPlayers() {
  return (
    <div className="grid md:grid-cols-3 gap-5">
      {categories.map((category, i) => (
        <Card key={i} className="border-0 shadow-xl overflow-hidden">
          <CardHeader className={`pb-3 bg-gradient-to-br ${category.bgGradient}`}>
            <CardTitle className="text-base flex items-center gap-2">
              <div className={`w-8 h-8 rounded-lg ${category.accentColor}/10 flex items-center justify-center`}>
                <category.icon className={`w-4 h-4 ${category.iconColor}`} />
              </div>
              {category.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {category.players.map((player, j) => (
              <div
                key={j}
                className={`
                  flex items-center gap-3 p-3 rounded-xl
                  ${j === 0 ? `bg-gradient-to-r ${category.bgGradient} border border-border/50` : "hover:bg-muted/50"}
                  transition-all group cursor-pointer
                `}
              >
                {/* Rank */}
                <div className={`
                  w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                  ${j === 0 ? `${category.accentColor} text-white shadow-md` : "bg-muted text-muted-foreground"}
                `}>
                  {j + 1}
                </div>

                {/* Avatar */}
                <Avatar className={`w-11 h-11 ${j === 0 ? "ring-2 ring-offset-2" : ""}`} style={{ 
                  ["--tw-ring-color" as string]: j === 0 ? `hsl(var(--${category.iconColor.replace("text-", "")}))` : undefined 
                }}>
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${player.avatar}`} />
                  <AvatarFallback className="bg-muted font-semibold text-sm">
                    {player.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                    {player.name}
                  </h4>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <span>{player.flag}</span>
                    {player.team}
                  </p>
                </div>

                {/* Stat */}
                <div className="text-right shrink-0">
                  <span className="font-mono font-bold text-xl block">{player.stat}</span>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-medium">
                    <ArrowUpRight className="w-2.5 h-2.5 mr-0.5 text-primary" />
                    {player.change}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
