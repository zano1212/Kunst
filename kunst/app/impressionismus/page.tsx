import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EpochNavigation } from "@/components/epoch-navigation"

export default function ImpressionismusPage() {
  const artists = [
    { name: "Claude Monet", work: "Impression, Sonnenaufgang", specialty: "Der Mann mit den Seerosen" },
    {
      name: "Pierre-Auguste Renoir",
      work: "Bal du moulin de la Galette",
      specialty: "Fröhliche Feiern & schöne Menschen",
    },
    { name: "Edgar Degas", work: "Die Tanzklasse", specialty: "Ballerinas aus jedem Winkel" },
    { name: "Camille Pissarro", work: "Boulevard Montmartre", specialty: "Pariser Straßenszenen" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-pink-50 to-yellow-50">
      {/* Soft dotted pattern overlay */}
      <div
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(147, 197, 253, 0.3) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      ></div>

      <EpochNavigation currentEpoch="Impressionismus" />

      <header className="relative container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/40 backdrop-blur-md rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 shadow-lg border border-sky-200">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light text-sky-800 mb-4 sm:mb-6 tracking-wide leading-tight">
              Impressionismus
            </h1>
            <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-sky-300 to-pink-200"></div>
              <p className="text-xl sm:text-2xl text-sky-700 font-light">1860 - 1890</p>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-pink-200 to-yellow-200"></div>
            </div>
            <p className="text-base sm:text-lg md:text-xl text-sky-700 leading-relaxed font-light text-pretty">
              Raus aus dem Atelier, rein in die Natur! Die Impressionisten packten ihre Staffeleien und malten draußen -
              bei Sonnenschein, Regen, egal. Hauptsache, das Licht stimmt!
            </p>
          </div>
        </div>
      </header>

      {/* Light Points Section - Natürlichere Texte */}
      <section className="relative container mx-auto px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-serif font-light text-sky-800 mb-12 text-center">Was macht's besonders?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-sky-100/80 to-blue-100/80 backdrop-blur-sm rounded-2xl p-8 border border-sky-200 shadow-lg">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-sky-400"></div>
                <div className="w-3 h-3 rounded-full bg-pink-300"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
              </div>
              <h3 className="text-2xl font-serif font-light text-sky-800 mb-3">Licht, Licht, Licht!</h3>
              <p className="text-sky-700 leading-relaxed font-light">
                Monet malte die gleiche Kathedrale 30 Mal - nur zu verschiedenen Tageszeiten. Verrückt? Nein, genial! Er
                wollte zeigen, wie das Licht alles verändert.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-100/80 to-rose-100/80 backdrop-blur-sm rounded-2xl p-8 border border-pink-200 shadow-lg">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                <div className="w-3 h-3 rounded-full bg-pink-300"></div>
                <div className="w-3 h-3 rounded-full bg-sky-300"></div>
              </div>
              <h3 className="text-2xl font-serif font-light text-rose-800 mb-3">Tupfen statt mischen</h3>
              <p className="text-rose-700 leading-relaxed font-light">
                Die clevere Idee: Wenn du Blau und Gelb nebeneinander tupfst (statt zu mischen), mischt dein Auge die
                Farben selbst. Das Ergebnis? Viel lebendiger als jede Mischfarbe!
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-100/80 to-amber-100/80 backdrop-blur-sm rounded-2xl p-8 border border-yellow-200 shadow-lg">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-300"></div>
                <div className="w-3 h-3 rounded-full bg-orange-300"></div>
              </div>
              <h3 className="text-2xl font-serif font-light text-amber-800 mb-3">Schnappschüsse des Lebens</h3>
              <p className="text-amber-700 leading-relaxed font-light">
                Keine steifen Posen mehr! Impressionisten malten das Leben, wie es gerade passierte - Picknicks,
                Bootsfahrten, Tänzerinnen beim Aufwärmen. Wie Fotos, aber gemalt.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-100/80 to-pink-100/80 backdrop-blur-sm rounded-2xl p-8 border border-purple-200 shadow-lg">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-purple-400"></div>
                <div className="w-3 h-3 rounded-full bg-pink-300"></div>
                <div className="w-3 h-3 rounded-full bg-blue-300"></div>
              </div>
              <h3 className="text-2xl font-serif font-light text-purple-800 mb-3">Man sieht die Pinselstriche!</h3>
              <p className="text-purple-700 leading-relaxed font-light">
                Das war total skandalös damals! "Unfertig!" schrien die Kritiker. Aber genau das macht die Bilder so
                lebendig - man spürt förmlich, wie der Künstler gemalt hat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Artists Gallery - Korrigierte Bild-URLs und natürlichere Texte */}
      <section className="relative container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-serif font-light text-sky-800 mb-12 text-center">Die Stars der Szene</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {artists.map((artist, index) => (
              <div
                key={index}
                className="group bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-sky-200 shadow-lg hover:shadow-2xl transition-all hover:scale-105"
              >
                <div className="h-56 bg-gradient-to-br from-sky-200 via-pink-200 to-yellow-200 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={`/.jpg?height=280&width=250&query=${artist.name} impressionist painting style portrait soft light`}
                    alt={artist.name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent"></div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-serif font-light text-sky-800 mb-2">{artist.name}</h3>
                  <p className="text-sm text-sky-600 mb-1 font-light">{artist.specialty}</p>
                  <p className="text-sm text-sky-700 italic font-light">{artist.work}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote - Natürlicherer Text */}
      <section className="relative container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/50 backdrop-blur-lg rounded-3xl p-12 border border-sky-200 shadow-xl text-center">
            <div className="flex justify-center gap-3 mb-6">
              <div className="w-4 h-4 rounded-full bg-sky-400 animate-pulse"></div>
              <div className="w-4 h-4 rounded-full bg-pink-400 animate-pulse" style={{ animationDelay: "0.2s" }}></div>
              <div
                className="w-4 h-4 rounded-full bg-yellow-400 animate-pulse"
                style={{ animationDelay: "0.4s" }}
              ></div>
            </div>
            <blockquote className="text-3xl font-serif font-light text-sky-800 leading-relaxed italic">
              "Ich möchte malen, wie ein Vogel singt."
            </blockquote>
            <p className="text-xl text-sky-700 mt-6 font-light">— Claude Monet</p>
          </div>
        </div>
      </section>

      {/* Description - Natürlichere Texte */}
      <section className="relative container mx-auto px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-white/70 to-sky-100/70 backdrop-blur-md rounded-3xl p-12 border border-sky-200 shadow-xl">
            <h2 className="text-4xl font-serif font-light text-sky-800 mb-6 text-center">Eine kleine Revolution</h2>
            <div className="space-y-5 text-lg text-sky-800 leading-relaxed font-light">
              <p>
                Witzig: Der Name "Impressionismus" war eigentlich als Beleidigung gemeint! Ein Kritiker machte sich 1874
                über Monets Bild "Impression, Sonnenaufgang" lustig. Aber die Künstler dachten sich: "Hey, der Name ist
                eigentlich ganz gut!" und behielten ihn.
              </p>
              <p>
                Die offizielle Kunstszene in Paris fand die Impressionisten furchtbar. Die Bilder wurden aus
                Ausstellungen geworfen. Also machten sie ihre eigene Show - und das Publikum liebte es! Nach ein paar
                Jahren waren sie die Stars der Kunstwelt.
              </p>
              <p>
                Was viele nicht wissen: Die Impressionisten trafen sich regelmäßig im Café Guerbois, um über Kunst zu
                diskutieren. Stell dir vor: Monet, Renoir, Degas - alle an einem Tisch, bei Wein und guten Gesprächen.
                Ziemlich coole Runde, oder?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 sm:px-6 text-center">
        <Link href="/">
          <Button className="bg-gradient-to-r from-sky-400 to-pink-300 hover:from-sky-500 hover:to-pink-400 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
            Weitere Epochen entdecken
          </Button>
        </Link>
      </footer>
    </div>
  )
}
