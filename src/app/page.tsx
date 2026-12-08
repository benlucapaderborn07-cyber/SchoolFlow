
"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  Home,
  Settings,
  Bell,
  BookOpen,
  ChevronRight,
  MapPin,
  ArrowRight,
  Menu,
  X
} from "lucide-react";

const lessons = [
  { time: "08:00 – 08:45", subject: "Mathematik", teacher: "Herr Schneider", room: "R 204", color: "blue" },
  { time: "08:50 – 09:35", subject: "Deutsch", teacher: "Frau Weber", room: "R 112", color: "purple" },
  { time: "09:55 – 10:40", subject: "Englisch", teacher: "Herr Müller", room: "R 301", color: "green" },
  { time: "10:45 – 11:30", subject: "Biologie", teacher: "Frau Fischer", room: "Bio 1", color: "orange" },
  { time: "11:45 – 12:30", subject: "Geschichte", teacher: "Herr Becker", room: "R 205", color: "pink" }
];

const colorClasses: Record<string, string> = {
  blue: "bg-blue-400",
  purple: "bg-purple-400",
  green: "bg-green-400",
  orange: "bg-orange-400",
  pink: "bg-pink-400"
};

const navigation = [
  { name: "Übersicht", icon: Home },
  { name: "Stundenplan", icon: CalendarDays },
  { name: "Vertretungen", icon: Bell },
  { name: "Einstellungen", icon: Settings }
];

export default function HomePage() {
  const [active, setActive] = useState("Übersicht");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0b1020] text-white">
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0e1426] p-6 md:flex md:flex-col">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600">
              <BookOpen size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">SchoolFlow</h1>
              <p className="text-xs text-slate-400">Dein Schulalltag. Einfacher.</p>
            </div>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Menü
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => setActive(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                    active === item.name
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-950/40"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm font-semibold">SchoolFlow</p>
            <p className="mt-1 text-xs text-slate-400">Vorschau – Beispieldaten</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
          <header className="mb-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 md:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
                <BookOpen size={20} />
              </div>
              <span className="text-lg font-bold">SchoolFlow</span>
            </div>

            <div className="hidden md:block">
              <p className="text-sm text-slate-400">Dein persönlicher Überblick</p>
              <h2 className="mt-1 text-2xl font-bold">Guten Morgen 👋</h2>
            </div>

            <div className="ml-auto flex items-center gap-3">
              <button
                aria-label="Benachrichtigungen"
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300 hover:bg-white/10"
              >
                <Bell size={19} />
              </button>
              <div className="hidden rounded-xl border border-white/10 bg-white/5 px-4 py-2 sm:block">
                <p className="text-xs text-slate-400">Deine Klasse</p>
                <p className="text-sm font-semibold">10a · Vorschau</p>
              </div>
              <button
                className="rounded-xl border border-white/10 p-3 md:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menü öffnen"
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </header>

          {menuOpen && (
            <nav className="mb-6 space-y-2 rounded-2xl border border-white/10 bg-[#111a30] p-3 md:hidden">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setActive(item.name);
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl p-3 text-left text-sm hover:bg-white/10"
                  >
                    <Icon size={18} />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          )}

          <div className="mb-8 md:hidden">
            <p className="text-sm text-slate-400">Dein persönlicher Überblick</p>
            <h2 className="mt-1 text-2xl font-bold">Guten Morgen 👋</h2>
          </div>

          <div className="mb-8">
            <p className="mb-2 text-sm text-slate-400">DIENSTAG, 8. DEZEMBER</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {active === "Übersicht" ? "Dein Schultag." : active}
            </h2>
            <p className="mt-2 text-slate-400">
              Alles Wichtige für deinen Schultag auf einen Blick.
            </p>
          </div>

          <div className="mb-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <div className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-600/30 via-blue-900/30 to-[#111a30] p-6 sm:p-8">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
              <div className="relative">
                <div className="mb-6 flex items-center gap-2 text-sm text-blue-200">
                  <Clock3 size={17} />
                  Nächste Unterrichtsstunde
                </div>
                <h3 className="text-3xl font-bold">Mathematik</h3>
                <p className="mt-2 text-slate-300">Herr Schneider · Raum 204</p>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-400">Unterrichtszeit</p>
                    <p className="mt-1 text-lg font-semibold">08:00 – 08:45</p>
                  </div>
                  <span className="rounded-xl bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-200">
                    Vorschau
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#111a30] p-6">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-semibold">Heute im Überblick</h3>
                <CalendarDays className="text-slate-400" size={20} />
              </div>
              <div className="space-y-5">
                <div>
                  <p className="text-3xl font-bold">5</p>
                  <p className="text-sm text-slate-400">Unterrichtsstunden</p>
                </div>
                <div className="h-px bg-white/10" />
                <div>
                  <p className="text-3xl font-bold text-emerald-400">0</p>
                  <p className="text-sm text-slate-400">Vertretungen (Beispieldaten)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
            <div className="rounded-3xl border border-white/10 bg-[#111a30] p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">Dein Stundenplan</h3>
                  <p className="mt-1 text-sm text-slate-400">Dienstag · Beispieldaten</p>
                </div>
                <button
                  onClick={() => setActive("Stundenplan")}
                  className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300"
                >
                  Details <ChevronRight size={17} />
                </button>
              </div>

              <div className="space-y-3">
                {lessons.map((lesson, index) => (
                  <div
                    key={lesson.subject}
                    className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]"
                  >
                    <div className="hidden w-7 text-sm text-slate-500 sm:block">
                      {index + 1}
                    </div>
                    <div className={`h-10 w-1 rounded-full ${colorClasses[lesson.color]}`} />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{lesson.subject}</p>
                      <p className="mt-1 truncate text-xs text-slate-400">{lesson.teacher}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-slate-300">{lesson.time}</p>
                      <p className="mt-1 flex items-center justify-end gap-1 text-xs text-slate-500">
                        <MapPin size={12} /> {lesson.room}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#111a30] p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">Neuigkeiten</h3>
                  <p className="mt-1 text-sm text-slate-400">Aktuelle Änderungen</p>
                </div>
                <Bell size={19} className="text-slate-400" />
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-medium text-emerald-300">Keine Meldungen</span>
                </div>
                <p className="text-sm font-semibold">Alles ruhig!</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  In dieser Vorschau gibt es noch keine echten Vertretungsmeldungen.
                </p>
              </div>

              <button
                onClick={() => setActive("Vertretungen")}
                className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/10 p-4 text-sm text-slate-300 transition hover:bg-white/5"
              >
                Alle Vertretungen ansehen
                <ArrowRight size={17} />
              </button>

              <div className="mt-6 rounded-2xl bg-blue-500/10 p-4">
                <p className="text-sm font-semibold text-blue-200">SchoolFlow Hinweis</p>
                <p className="mt-2 text-xs leading-relaxed text-blue-100/70">
                  Dies ist eine Design-Vorschau. Echte Stundenpläne und Benachrichtigungen werden später verbunden.
                </p>
              </div>
            </div>
          </div>

          <footer className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-slate-500">
            SchoolFlow · Deine Schule. Dein Überblick.
          </footer>
        </section>
      </div>
    </main>
  );
}
