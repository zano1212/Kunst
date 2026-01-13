import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EpochNavigation } from "@/components/epoch-navigation"

export default function KlassizismusPage() {
  const artists = [
    { name: "Jacques-Louis David", work: "Der Schwur der Horatier" },
    { name: "Jean-Auguste-Dominique Ingres", work: "Die große Odaliske" },
    { name: "Antonio Canova", work: "Psyche von Amor erweckt" },
  ]

  const principles = [
    "Weniger ist mehr",
    "Klare Strukturen",
    "Perfekte Symmetrie",
    "Helden & Tugenden",
    "Griechisch-römische Motive",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50">
      <EpochNavigation currentEpoch="Klassizismus" />

      {/* Clean Header Line */}
      <div className="h-2 bg-gradient-to-r from-slate-300 via-blue-400 to-slate-300 hidden sm:block"></div>

      <header className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 sm:mb-8">
            <div className="w-16 sm:w-24 h-1 bg-slate-700 mx-auto"></div>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-slate-900 mb-4 sm:mb-6 tracking-tight leading-tight">
            KLASSIZISMUS
          </h1>
          <div className="flex items-center justify-center gap-4 sm:gap-8 mb-6 sm:mb-8">
            <div className="w-12 sm:w-16 h-px bg-slate-400"></div>
            <p className="text-xl sm:text-2xl text-slate-600 font-light">1750 - 1830</p>
            <div className="w-12 sm:w-16 h-px bg-slate-400"></div>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto text-pretty">
            Nach dem ganzen Barock-Bling war wieder Schluss mit lustig. Die Künstler sagten: "Wisst ihr was? Die alten
            Griechen hatten's drauf!" Und so wurde alles wieder streng, edel und sehr, sehr aufgeräumt.
          </p>
          <div className="mt-6 sm:mt-8">
            <div className="w-16 sm:w-24 h-1 bg-slate-700 mx-auto"></div>
          </div>
        </div>
      </header>

      {/* Structured Grid */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-8 sm:mb-12 text-center text-balance">
            Die goldenen Regeln
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="bg-white border-2 border-slate-300 p-4 sm:p-6 text-center hover:border-slate-500 transition-colors"
              >
                <div className="text-3xl sm:text-4xl font-serif font-bold text-slate-300 mb-2 sm:mb-3">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <p className="text-sm sm:text-base text-slate-800 font-medium leading-tight">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Classical Image */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="border-4 border-slate-300 p-4 bg-white">
            <img
              src="/classical-ancient-greek-temple-columns-architectur.jpg"
              alt="Klassizistische Architektur"
              className="w-full h-96 object-cover"
            />
          </div>
          <p className="text-center text-slate-600 mt-4 italic">
            Säulen, Säulen, überall Säulen - die Klassizisten waren richtig obsessed damit
          </p>
        </div>
      </section>

      {/* Artists Section - Korrigierte Bild-URLs */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-serif font-bold text-slate-900 mb-4 text-center">Die großen Namen</h2>
          <div className="w-32 h-px bg-slate-700 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {artists.map((artist, index) => (
              <div
                key={index}
                className="bg-white border-2 border-slate-300 overflow-hidden hover:border-slate-500 transition-colors"
              >
                <div className="h-64 bg-gradient-to-br from-slate-100 to-blue-50 flex items-center justify-center border-b-2 border-slate-300">
                  <img
                    src={`/.jpg?height=300&width=300&query=${artist.name} classical portrait neoclassical style`}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">{artist.name}</h3>
                  <div className="w-12 h-px bg-slate-400 mx-auto mb-3"></div>
                  <p className="text-slate-700">{artist.work}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border-4 border-slate-300 p-12 text-center">
            <div className="mb-6">
              <div className="w-16 sm:w-24 h-px bg-slate-700 mx-auto"></div>
            </div>
            <blockquote className="text-3xl font-serif text-slate-900 leading-relaxed mb-6">
              "Die edle Einfalt und stille Größe der griechischen Statuen ist das wahre Kennzeichen der griechischen
              Schriften aus den besten Zeiten."
            </blockquote>
            <div className="w-16 sm:w-24 h-px bg-slate-700 mx-auto mb-6"></div>
            <p className="text-xl sm:text-lg md:text-xl text-slate-700 font-medium">— Johann Joachim Winckelmann</p>
          </div>
        </div>
      </section>

      {/* Content Columns - Natürlichere Texte */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border-2 border-slate-300 p-8">
              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Warum plötzlich antik?</h3>
              <div className="w-16 sm:w-24 h-px bg-slate-400 mb-4"></div>
              <p className="text-slate-700 leading-relaxed">
                Na ja, in Pompeji und Herculaneum wurden gerade echte römische Häuser ausgegraben - wie ein Zeitkapsel!
                Alle waren begeistert. Außerdem hatten die Leute genug von dem ganzen Schnörkel-Wahnsinn des Rokoko.
                Zeit für was Ernstes!
              </p>
            </div>

            <div className="bg-white border-2 border-slate-300 p-8">
              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Die Technik</h3>
              <div className="w-16 sm:w-24 h-px bg-slate-400 mb-4"></div>
              <p className="text-slate-700 leading-relaxed">
                Klassizisten malten super sauber - keine wilden Pinselstriche wie später bei den Impressionisten. Alles
                war glatt wie poliert, die Konturen messerscharf. Die Körper? Perfekt proportioniert wie griechische
                Statuen.
              </p>
            </div>

            <div className="bg-white border-2 border-slate-300 p-8">
              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Was wurde gemalt?</h3>
              <div className="w-16 sm:w-24 h-px bg-slate-400 mb-4"></div>
              <p className="text-slate-700 leading-relaxed">
                Helden, die sich für ihr Vaterland opfern. Edle Römer, die schwere Entscheidungen treffen. Göttinnen in
                wehenden Gewändern. Klingt pathetisch? War es auch! Aber mit Absicht - Kunst sollte Tugenden vermitteln.
              </p>
            </div>

            <div className="bg-white border-2 border-slate-300 p-8">
              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Das Erbe</h3>
              <div className="w-16 sm:w-24 h-px bg-slate-400 mb-4"></div>
              <p className="text-slate-700 leading-relaxed">
                Schau dich mal in deiner Stadt um: Gerichtsgebäude, Museen, Banken - überall diese Säulen! Das ist
                Klassizismus. Er hat sich so in unser Bild von "wichtigen" Gebäuden eingebrannt, dass wir's kaum noch
                bemerken.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer Line */}
      <div className="h-2 bg-gradient-to-r from-slate-300 via-blue-400 to-slate-300"></div>

      <footer className="border-t border-gray-200 py-12 px-4 sm:px-6 text-center bg-white">
        <Link href="/">
          <Button className="bg-slate-800 hover:bg-slate-900 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg border-2 border-slate-900 shadow-lg hover:shadow-xl transition-all">
            Weitere Epochen entdecken
          </Button>
        </Link>
      </footer>
    </div>
  )
}
