import Link from "next/link"
import { EpochNavigation } from "@/components/epoch-navigation"

export default function HomePage() {
  const epochs = [
    {
      name: "Romantik",
      period: "1790-1850",
      color: "from-blue-400 via-blue-300 to-green-200",
      href: "/romantik",
      description: "Gefühl pur - wenn die Natur zur Seele spricht",
      image: "romantic misty landscape with mountains at dawn",
    },
    {
      name: "Renaissance",
      period: "1400-1600",
      color: "from-amber-300 via-amber-200 to-yellow-100",
      href: "/renaissance",
      description: "Als die Kunst perfekt werden wollte",
      image: "renaissance classical architecture with columns and domes",
    },
    {
      name: "Barock",
      period: "1600-1750",
      color: "from-amber-700 via-amber-600 to-yellow-600",
      href: "/barock",
      description: "Mehr ist mehr - Gold, Drama und ganz viel Wow",
      image: "ornate baroque palace interior with gold decorations",
    },
    {
      name: "Klassizismus",
      period: "1750-1830",
      color: "from-slate-200 via-slate-100 to-blue-50",
      href: "/klassizismus",
      description: "Zurück zu den alten Griechen - nur schicker",
      image: "classical greek temple with white marble columns",
    },
    {
      name: "Impressionismus",
      period: "1860-1890",
      color: "from-sky-300 via-pink-200 to-violet-100",
      href: "/impressionismus",
      description: "Wenn Licht tanzt und Farben singen",
      image: "impressionist garden with colorful flowers and light",
    },
    {
      name: "Expressionismus",
      period: "1905-1925",
      color: "from-red-600 via-orange-500 to-yellow-500",
      href: "/expressionismus",
      description: "Gefühle so laut, dass sie schreien",
      image: "expressionist bold colorful abstract city scene",
    },
    {
      name: "Moderne",
      period: "1900-heute",
      color: "from-gray-300 via-gray-200 to-gray-100",
      href: "/moderne",
      description: "Regeln brechen und neu denken",
      image: "modern minimalist abstract geometric composition",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-blue-50">
      <EpochNavigation />

      {/* Hero Section */}
      <header className="pt-24 pb-16 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-gray-900 mb-6 text-balance leading-[1.1]">
              Die Reise durch die
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                Kunstgeschichte
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed text-pretty">
              Willkommen! Hier nehmen wir dich mit auf eine Zeitreise durch die spannendsten Epochen der Kunst. Von
              verträumten Landschaften bis zu wilden Farbexplosionen - jede Zeit hatte ihren eigenen Style.
            </p>
          </div>

          {/* Hero Image - Korrigierte Bild-URL */}
          <div className="max-w-6xl mx-auto mb-12 rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="/art-history-museum-gallery-famous-paintings-master.jpg"
              alt="Kunstgeschichte Übersicht"
              className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover"
            />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 pb-20 max-w-7xl">
        {/* Epochs Grid */}
        <section className="mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-12 text-center text-balance">
            Erkunden Sie die Epochen
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {epochs.map((epoch) => (
              <Link key={epoch.name} href={epoch.href}>
                <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.03]">
                  {/* Image Background - Korrigierte Bild-URL */}
                  <div className="aspect-[4/5] relative">
                    <img
                      src={`/.jpg?key=f7feh&height=500&width=400&query=${epoch.image}`}
                      alt={epoch.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-b ${epoch.color} opacity-75 group-hover:opacity-60 transition-opacity mix-blend-multiply`}
                    />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                    <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                      <p className="text-sm sm:text-base text-white/90 font-semibold mb-2 tracking-wider">
                        {epoch.period}
                      </p>
                      <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3 text-balance leading-tight drop-shadow-lg">
                        {epoch.name}
                      </h3>
                      <p className="text-base sm:text-lg text-white/95 leading-snug drop-shadow">{epoch.description}</p>
                      <div className="flex items-center text-white font-semibold mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-sm sm:text-base">Mehr erfahren</span>
                        <span className="ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Info Section - Natürlichere Texte */}
        <section className="max-w-5xl mx-auto mb-20">
          <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8 text-balance text-center">
              Warum Kunstgeschichte?
            </h2>
            <div className="space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed">
              <p className="text-pretty">
                Kunst erzählt Geschichten - von Menschen, die vor Jahrhunderten lebten, von ihren Träumen, Ängsten und
                davon, wie sie die Welt sahen. Jedes Gemälde ist wie ein Fenster in eine andere Zeit.
              </p>
              <p className="text-pretty">
                Das Coole daran? Du kannst sehen, wie sich der Geschmack verändert hat. Die Romantiker fanden neblige
                Berge total tiefgründig, während die Impressionisten lieber Seerosenteiche im Sonnenlicht malten. Und
                die Expressionisten? Die haben einfach gemalt, wie sich Wut oder Freude anfühlt - egal ob's "schön"
                aussah.
              </p>
              <p className="text-pretty">
                Hier kannst du alle diese Welten entdecken. Klick dich durch die Epochen und finde heraus, welcher
                Kunststil am besten zu dir passt!
              </p>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-12 text-center text-balance">
            Zeitstrahl der Kunstepochen
          </h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500 transform sm:-translate-x-1/2" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {epochs.map((epoch, index) => (
                <div
                  key={epoch.name}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  } flex-row gap-8`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 sm:left-1/2 w-6 h-6 rounded-full bg-white border-4 border-purple-500 transform sm:-translate-x-1/2 shadow-lg z-10" />

                  {/* Content */}
                  <div className={`flex-1 ml-16 sm:ml-0 ${index % 2 === 0 ? "sm:text-right sm:pr-16" : "sm:pl-16"}`}>
                    <Link href={epoch.href}>
                      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-2">{epoch.name}</h3>
                        <p className="text-base sm:text-lg text-purple-600 font-semibold mb-2">{epoch.period}</p>
                        <p className="text-sm sm:text-base text-gray-600">{epoch.description}</p>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Quote - Anderes Zitat */}
        <section className="max-w-4xl mx-auto text-center mb-20">
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-serif italic text-gray-800 leading-relaxed text-balance mb-6">
            "Jeder Künstler taucht seine Pinsel in seine eigene Seele."
          </blockquote>
          <p className="text-xl sm:text-2xl text-gray-600 font-medium">— Henry Ward Beecher</p>
        </section>
      </main>

      <footer className="py-12 px-4 sm:px-6 text-center text-gray-600 border-t border-gray-200 bg-white/50">
        <p className="text-base sm:text-lg font-medium">© 2025 Kunstgeschichte Reise</p>
        <p className="text-sm sm:text-base mt-2">Eine künstlerische Reise durch die Jahrhunderte</p>
      </footer>
    </div>
  )
}
