import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Medal, Trophy, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const groupA = [
  { team: "India", flag: "🇮🇳", played: 5, won: 4, lost: 1, nrr: "+1.245", points: 8, form: ["W", "W", "L", "W", "W"] },
  { team: "Australia", flag: "🇦🇺", played: 5, won: 4, lost: 1, nrr: "+0.982", points: 8, form: ["W", "L", "W", "W", "W"] },
  { team: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", played: 5, won: 3, lost: 2, nrr: "+0.456", points: 6, form: ["W", "W", "L", "L", "W"] },
  { team: "New Zealand", flag: "🇳🇿", played: 5, won: 2, lost: 3, nrr: "-0.234", points: 4, form: ["L", "W", "W", "L", "L"] },
  { team: "Bangladesh", flag: "🇧🇩", played: 5, won: 1, lost: 4, nrr: "-1.102", points: 2, form: ["L", "L", "W", "L", "L"] },
]

const groupB = [
  { team: "South Africa", flag: "🇿🇦", played: 5, won: 5, lost: 0, nrr: "+1.876", points: 10, form: ["W", "W", "W", "W", "W"] },
  { team: "Pakistan", flag: "🇵🇰", played: 5, won: 3, lost: 2, nrr: "+0.654", points: 6, form: ["W", "L", "W", "L", "W"] },
  { team: "Sri Lanka", flag: "🇱🇰", played: 5, won: 3, lost: 2, nrr: "+0.321", points: 6, form: ["L", "W", "W", "W", "L"] },
  { team: "West Indies", flag: "🌴", played: 5, won: 2, lost: 3, nrr: "-0.456", points: 4, form: ["W", "L", "L", "W", "L"] },
  { team: "Afghanistan", flag: "🇦🇫", played: 5, won: 0, lost: 5, nrr: "-2.145", points: 0, form: ["L", "L", "L", "L", "L"] },
]

function StandingsTable({ teams }: { teams: typeof groupA }) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-border/50">
            <TableHead className="w-10 text-center">#</TableHead>
            <TableHead>Team</TableHead>
            <TableHead className="text-center w-12">P</TableHead>
            <TableHead className="text-center w-12">W</TableHead>
            <TableHead className="text-center w-12">L</TableHead>
            <TableHead className="text-center hidden md:table-cell">NRR</TableHead>
            <TableHead className="text-center hidden sm:table-cell">Form</TableHead>
            <TableHead className="text-center w-14">Pts</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {teams.map((team, i) => (
            <TableRow 
              key={i} 
              className={`
                ${i < 2 ? "bg-primary/5 hover:bg-primary/10" : "hover:bg-muted/50"}
                transition-colors
              `}
            >
              <TableCell className="text-center">
                {i === 0 && <Medal className="w-5 h-5 text-yellow-500 mx-auto" />}
                {i === 1 && <Medal className="w-5 h-5 text-slate-400 mx-auto" />}
                {i === 2 && <Medal className="w-5 h-5 text-amber-700 mx-auto" />}
                {i > 2 && <span className="text-muted-foreground font-medium">{i + 1}</span>}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <span className="text-xl">{team.flag}</span>
                  <span className="font-semibold">{team.team}</span>
                </div>
              </TableCell>
              <TableCell className="text-center text-muted-foreground">{team.played}</TableCell>
              <TableCell className="text-center">
                <span className="font-semibold text-primary">{team.won}</span>
              </TableCell>
              <TableCell className="text-center">
                <span className="font-medium text-destructive/70">{team.lost}</span>
              </TableCell>
              <TableCell className="text-center hidden md:table-cell">
                <div className="flex items-center justify-center gap-1">
                  {team.nrr.startsWith("+") ? (
                    <TrendingUp className="w-3 h-3 text-primary" />
                  ) : team.nrr.startsWith("-") ? (
                    <TrendingDown className="w-3 h-3 text-destructive" />
                  ) : (
                    <Minus className="w-3 h-3 text-muted-foreground" />
                  )}
                  <span className={`font-mono text-sm ${
                    team.nrr.startsWith("+") ? "text-primary" : 
                    team.nrr.startsWith("-") ? "text-destructive" : ""
                  }`}>
                    {team.nrr}
                  </span>
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <div className="flex items-center justify-center gap-1">
                  {team.form.slice(-5).map((result, j) => (
                    <span
                      key={j}
                      className={`
                        w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center
                        ${result === "W" ? "bg-primary/20 text-primary" : "bg-destructive/20 text-destructive"}
                      `}
                    >
                      {result}
                    </span>
                  ))}
                </div>
              </TableCell>
              <TableCell className="text-center">
                <span className="font-bold text-lg">{team.points}</span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function LeagueStandings() {
  return (
    <Card className="border-0 shadow-xl">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Trophy className="w-4 h-4 text-primary" />
            </div>
            League Standings
          </CardTitle>
          <Badge variant="outline" className="text-xs">World Cup 2026</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="groupA">
          <TabsList className="mb-4 p-1 bg-muted/50">
            <TabsTrigger value="groupA" className="font-medium">Group A</TabsTrigger>
            <TabsTrigger value="groupB" className="font-medium">Group B</TabsTrigger>
          </TabsList>
          <TabsContent value="groupA" className="m-0">
            <StandingsTable teams={groupA} />
          </TabsContent>
          <TabsContent value="groupB" className="m-0">
            <StandingsTable teams={groupB} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
