import Link from "next/link"
import { Button } from "@/components/ui/button"

interface EpochNavigationProps {
  currentEpoch?: string
}

export function EpochNavigation({ currentEpoch }: EpochNavigationProps) {
  const epochs = [
    { name: "Romantik", href: "/romantik" },
    { name: "Renaissance", href: "/renaissance" },
    { name: "Barock", href: "/barock" },
    { name: "Klassizismus", href: "/klassizismus" },
    { name: "Impressionismus", href: "/impressionismus" },
    { name: "Expressionismus", href: "/expressionismus" },
    { name: "Moderne", href: "/moderne" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-lg sm:text-xl font-serif font-bold text-foreground hover:opacity-80 transition-opacity"
          >
            Kunstgeschichte
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {epochs.map((epoch) => (
              <Link key={epoch.name} href={epoch.href}>
                <Button variant="ghost" size="sm" className={currentEpoch === epoch.name ? "bg-accent" : ""}>
                  {epoch.name}
                </Button>
              </Link>
            ))}
          </div>

          <Button variant="outline" size="sm" className="lg:hidden bg-transparent" aria-label="Navigation menu">
            Epochen
          </Button>
        </div>
      </div>
    </nav>
  )
}
