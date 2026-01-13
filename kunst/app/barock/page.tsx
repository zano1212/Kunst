import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EpochNavigation } from "@/components/epoch-navigation"

export default function BarockPage() {
  const artists = [
    { name: "Peter Paul Rubens", style: "Üppig und lebendig", work: "Die Kreuzaufrichtung" },
    { name: "Caravaggio", style: "Der Meister der Schatten", work: "Die Berufung des Heiligen Matthäus" },
    { name: "Rembrandt", style: "Seelenmaler aus Amsterdam", work: "Die Nachtwache" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900 via-yellow-800 to-red-900 text-amber-50">
      <EpochNavigation currentEpoch="Barock" />

      {/* Ornamental Header */}
      <div className="bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 py-2 hidden sm:block">
        <div className="container mx-auto px-4 sm:px-6 flex justify-center gap-2 sm:gap-4">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="text-amber-900 text-sm sm:text-base">
              ❋
            </span>
          ))}
        </div>
      </div>

      <header className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-16 relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-yellow-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-amber-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="border-4 sm:border-8 border-double border-yellow-500 bg-gradient-to-br from-amber-950/90 to-red-950/90 p-8 sm:p-12 md:p-16 rounded-2xl sm:rounded-3xl shadow-2xl backdrop-blur-sm">
            <div className="mb-4 sm:mb-6">
              <span className="text-4xl sm:text-6xl text-yellow-400">✦</span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-300 mb-4 sm:mb-6 drop-shadow-lg leading-tight">
              BAROCK
            </h1>
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-yellow-500"></div>
              <p className="text-xl sm:text-2xl text-yellow-300 font-bold">1600 - 1750</p>
              <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-yellow-500"></div>
            </div>
            <p className="text-base sm:text-lg md:text-xl text-amber-200 leading-relaxed max-w-3xl mx-auto text-pretty">
              Wenn die Renaissance "weniger ist mehr" war, dann war Barock "mehr ist niemals genug"! Gold, Drama,
              Emotionen - alles wurde auf die Spitze getrieben.
            </p>
            <div className="mt-4 sm:mt-6">
              <span className="text-4xl sm:text-6xl text-yellow-400">✦</span>
            </div>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-center mb-3 sm:mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-300 text-balance">
            Das macht Barock aus
          </h2>
          <div className="flex justify-center mb-8 sm:mb-12">
            <div className="h-2 w-32 sm:w-48 bg-gradient-to-r from-yellow-600 via-amber-400 to-yellow-600 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-gradient-to-br from-amber-800 to-red-900 border-2 sm:border-4 border-yellow-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 text-6xl sm:text-8xl text-yellow-500/20 font-serif">❋</div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-yellow-400 mb-3 sm:mb-4 relative z-10 text-balance">
                Krasse Kontraste
              </h3>
              <p className="text-sm sm:text-base text-amber-100 leading-relaxed relative z-10">
                Caravaggio hat's erfunden: Pechschwarze Schatten treffen auf gleißend helles Licht. Das nennt man
                Chiaroscuro, und es macht jede Szene mega dramatisch!
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-800 to-amber-900 border-2 sm:border-4 border-yellow-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 text-6xl sm:text-8xl text-amber-500/20 font-serif">❋</div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-yellow-400 mb-3 sm:mb-4 relative z-10 text-balance">
                Alles bewegt sich
              </h3>
              <p className="text-sm sm:text-base text-amber-100 leading-relaxed relative z-10">
                Vergiss steife Posen! Im Barock wirbelt alles: wehende Gewänder, fliegende Engel, dramatische Gesten.
                Die Bilder scheinen fast zu leben.
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-900 to-amber-900 border-2 sm:border-4 border-yellow-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 text-6xl sm:text-8xl text-red-500/20 font-serif">❋</div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-yellow-400 mb-3 sm:mb-4 relative z-10 text-balance">
                Bling Bling überall
              </h3>
              <p className="text-sm sm:text-base text-amber-100 leading-relaxed relative z-10">
                Gold, Stuck, Marmor - barocke Kirchen und Paläste sind der Wahnsinn! Die Kirche und der Adel wollten
                zeigen, wie mächtig sie sind. Subtilität? Kennen die nicht.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-900 to-yellow-900 border-2 sm:border-4 border-yellow-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 text-6xl sm:text-8xl text-yellow-500/20 font-serif">❋</div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-yellow-400 mb-3 sm:mb-4 relative z-10 text-balance">
                Volle Emotionen
              </h3>
              <p className="text-sm sm:text-base text-amber-100 leading-relaxed relative z-10">
                Barocke Kunst will dich packen! Religiöse Ekstase, Todesangst, göttliche Erleuchtung - alles wird so
                intensiv dargestellt, dass du es fast selbst fühlst.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Masters Section - Korrigierte Bild-URLs */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 bg-gradient-to-b from-transparent via-black/20 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-center mb-8 sm:mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-300 text-balance">
            Die großen Namen
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {artists.map((artist, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-amber-900 to-red-950 border-2 sm:border-4 border-yellow-600 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform">
                  <div className="h-56 sm:h-64 md:h-72 bg-gradient-to-br from-amber-700 to-red-900 flex items-center justify-center relative overflow-hidden">
                    <img
                      src={`/.jpg?height=350&width=300&query=${artist.name} baroque dramatic lighting portrait`}
                      alt={artist.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-5 sm:p-6 bg-gradient-to-br from-amber-950 to-red-950">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-yellow-300 mb-2 text-balance">
                      {artist.name}
                    </h3>
                    <p className="text-sm sm:text-base text-amber-300 font-semibold mb-2">{artist.style}</p>
                    <p className="text-sm text-amber-200 italic">Meisterwerk: {artist.work}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dramatic Quote */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-amber-950 to-red-950 border-4 sm:border-8 border-double border-yellow-500 p-8 sm:p-12 md:p-16 rounded-2xl sm:rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 text-7xl sm:text-9xl text-yellow-500/10">❋</div>
            <div className="absolute bottom-0 right-0 text-7xl sm:text-9xl text-yellow-500/10">❋</div>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl font-serif text-center text-yellow-200 leading-relaxed relative z-10 text-balance italic">
              "Jedes Gemälde ist eine Schlacht zwischen dem Künstler und der Leinwand."
            </blockquote>
            <p className="text-xl sm:text-2xl text-amber-300 mt-6 sm:mt-8 text-center font-bold relative z-10">
              — Caravaggio
            </p>
          </div>
        </div>
      </section>

      {/* Description - Natürlichere Texte */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-amber-950/80 to-red-950/80 border-2 sm:border-4 border-yellow-600 rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl backdrop-blur-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-yellow-300 mb-6 sm:mb-8 text-center text-balance">
            Warum so dramatisch?
          </h2>
          <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-amber-100 leading-relaxed">
            <p>
              Der Barock entstand in einer Zeit religiöser Kämpfe. Die katholische Kirche hatte gerade die Reformation
              überstanden und wollte zurückschlagen - mit Kunst! Die Idee: Wenn die Protestanten schlichte Kirchen
              haben, machen wir unsere so prächtig, dass die Leute vor Staunen auf die Knie fallen.
            </p>
            <p>
              Caravaggio war dabei der absolute Revolutionär. Er malte biblische Figuren nicht als idealisierte Heilige,
              sondern als echte Menschen mit Falten und schmutzigen Füßen. Und seine Lichttechnik? Filmregisseure
              kopieren sie bis heute!
            </p>
            <p>
              Rubens hingegen feierte das Leben in vollen Zügen - buchstäblich. Seine üppigen Figuren strotzen vor
              Lebensfreude und Sinnlichkeit. "Rubenesque" ist heute noch ein Begriff für kurvige Schönheit.
            </p>
          </div>
        </div>
      </section>

      {/* Ornamental Footer */}
      <div className="bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 py-2 hidden sm:block">
        <div className="container mx-auto px-4 sm:px-6 flex justify-center gap-2 sm:gap-4">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="text-amber-900 text-sm sm:text-base">
              ❋
            </span>
          ))}
        </div>
      </div>

      <footer className="py-12 px-4 sm:px-6 text-center border-t-2 sm:border-t-4 border-yellow-600">
        <Link href="/">
          <Button className="bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-amber-950 px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg rounded-full border-2 sm:border-4 border-yellow-400 font-bold shadow-2xl hover:shadow-xl transition-all">
            Weitere Epochen entdecken
          </Button>
        </Link>
      </footer>
    </div>
  )
}
