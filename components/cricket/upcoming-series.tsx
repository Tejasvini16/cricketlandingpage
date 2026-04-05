import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Trophy, MapPin, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const series = [
  {
    name: "T20 World Cup",
    dates: "Jun 1 - Jun 29, 2026",
    venue: "West Indies & USA",
    teams: 20,
    bgGradient: "from-primary/15 to-primary/5",
    borderColor: "border-primary/20 hover:border-primary/40",
    accentColor: "bg-primary",
    icon: "🏆",
    status: "upcoming",
  },
  {
    name: "Indian Premier League",
    dates: "Mar 22 - May 26, 2026",
    venue: "India",
    teams: 10,
    bgGradient: "from-accent/15 to-accent/5",
    borderColor: "border-accent/20 hover:border-accent/40",
    accentColor: "bg-accent",
    icon: "🏏",
    status: "live",
  },
  {
    name: "The Ashes",
    dates: "Jul 10 - Aug 31, 2026",
    venue: "England",
    teams: 2,
    bgGradient: "from-chart-3/15 to-chart-3/5",
    borderColor: "border-chart-3/20 hover:border-chart-3/40",
    accentColor: "bg-chart-3",
    icon: "🔥",
    status: "upcoming",
  },
  {
    name: "Pakistan Super League",
    dates: "Feb 15 - Mar 18, 2026",
    venue: "Pakistan",
    teams: 6,
    bgGradient: "from-chart-4/15 to-chart-4/5",
    borderColor: "border-chart-4/20 hover:border-chart-4/40",
    accentColor: "bg-chart-4",
    icon: "⭐",
    status: "completed",
  },
]

export function UpcomingSeries() {
  return (
    <Card className="border-0 shadow-xl">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Trophy className="w-4 h-4 text-primary" />
            </div>
            Upcoming Series
          </CardTitle>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {series.map((s, i) => (
            <div
              key={i}
              className={`
                relative overflow-hidden rounded-2xl border p-4 
                bg-gradient-to-br ${s.bgGradient} ${s.borderColor}
                hover:shadow-lg transition-all cursor-pointer group
              `}
            >
              {/* Status badge */}
              {s.status === "live" && (
                <Badge className="absolute top-3 right-3 bg-live text-white text-[10px] px-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 animate-pulse" />
                  LIVE
                </Badge>
              )}
              {s.status === "completed" && (
                <Badge variant="secondary" className="absolute top-3 right-3 text-[10px] px-1.5">
                  Completed
                </Badge>
              )}

              {/* Icon */}
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{s.icon}</div>
              
              {/* Content */}
              <h3 className="font-bold text-sm mb-2 line-clamp-1">{s.name}</h3>
              
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3 shrink-0" />
                  <span className="line-clamp-1">{s.dates}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="line-clamp-1">{s.venue}</span>
                </div>
              </div>

              {/* Teams count */}
              <div className="mt-3 pt-3 border-t border-border/30">
                <span className="text-xs font-medium text-muted-foreground">{s.teams} Teams</span>
              </div>

              {/* Accent bar */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${s.accentColor} opacity-50`} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
