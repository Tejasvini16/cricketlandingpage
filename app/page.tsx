import { DashboardHeader } from "@/components/cricket/dashboard-header";
import { LiveMatchCard } from "@/components/cricket/live-match-card";
import { LiveChat } from "@/components/cricket/live-chat";
import { PlayerMatchup } from "@/components/cricket/player-matchup";
import { UpcomingSeries } from "@/components/cricket/upcoming-series";
import { LeagueStandings } from "@/components/cricket/league-standings";
import { LeadingPlayers } from "@/components/cricket/leading-players";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Live Match Section */}
        <section className="mb-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
            <LiveMatchCard />
            <LiveChat />
          </div>
        </section>

        {/* Player Matchup */}
        <section className="mb-8">
          <PlayerMatchup />
        </section>

        {/* Upcoming Series */}
        <section className="mb-8">
          <UpcomingSeries />
        </section>

        {/* League Standings & Leading Players */}
        <section className="mb-8 grid gap-6 lg:grid-cols-2">
          <LeagueStandings />
          <LeadingPlayers />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="white" fillOpacity="0.3" />
                    <circle cx="12" cy="8" r="2" fill="white" />
                  </svg>
                </div>
                <span className="text-xl font-bold">CricStream</span>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                Your ultimate destination for live cricket streaming, scores, stats, and tournament coverage.
              </p>
              <div className="flex gap-3">
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-4 font-semibold">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="transition-colors hover:text-foreground">Live Scores</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Match Schedule</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Player Rankings</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Team Standings</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">News & Articles</a></li>
              </ul>
            </div>

            {/* Tournaments */}
            <div>
              <h4 className="mb-4 font-semibold">Tournaments</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="transition-colors hover:text-foreground">IPL 2026</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">T20 World Cup</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">The Ashes</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Big Bash League</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">PSL 2026</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-4 font-semibold">Contact Us</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>support@cricstream.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>123 Cricket Lane, Sports City, SC 12345</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
            <p className="text-sm text-muted-foreground">
              2026 CricStream. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="transition-colors hover:text-foreground">Privacy Policy</a>
              <a href="#" className="transition-colors hover:text-foreground">Terms of Service</a>
              <a href="#" className="transition-colors hover:text-foreground">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
