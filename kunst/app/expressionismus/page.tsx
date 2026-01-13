import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EpochNavigation } from "@/components/epoch-navigation"

export default function ExpressionismusPage() {
  const artists = [
    { name: "Ernst Ludwig Kirchner", movement: "Die Brücke", work: "Straßenszene Berlin" },
    { name: "Wassily Kandinsky", movement: "Der Blaue Reiter", work: "Komposition VII" },
    { name: "Edvard Munch", movement: "Einzelgänger", work: "Der Schrei" },
    { name: "Emil Nolde", movement: "Die Brücke", work: "Das Leben Christi" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500">
      {/* Angular zigzag pattern */}
      <div
        className="fixed inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(45deg, transparent 40%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.3) 60%, transparent 60%),
            linear-gradient(-45deg, transparent 40%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.3) 60%, transparent 60%)
          `,
          backgroundSize: "40px 40px",
        }}
      ></div>

      {/* Navigation */}
      <EpochNavigation currentEpoch="Expressionismus" />

      {/* Intense Hero - Natürlicherer Text */}
      <header className="relative container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="transform -rotate-1 bg-black/80 p-8 sm:p-10 md:p-12 border-4 sm:border-8 border-white shadow-2xl">
            <div className="transform rotate-2">
              <h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-4 sm:mb-6 tracking-tight leading-tight"
                style={{ textShadow: "3px 3px 0 #ef4444, 6px 6px 0 #f97316" }}
              >
                EXPRESSIONISMUS
              </h1>
              <div className="flex items-center gap-4 sm:gap-6 mb-4 sm:mb-6 flex-wrap justify-center">
                <div className="w-16 sm:w-20 h-2 bg-red-500 transform -skew-x-12"></div>
                <p className="text-2xl sm:text-3xl text-yellow-400 font-black">1905 - 1925</p>
                <div className="w-16 sm:w-20 h-2 bg-orange-500 transform skew-x-12"></div>
              </div>
              <p className="text-lg sm:text-xl md:text-2xl text-white leading-relaxed font-bold text-pretty">
                LAUT. BUNT. KRASS. Die Expressionisten hatten keine Lust mehr auf hübsche Bilder. Sie wollten zeigen,
                wie sich Angst, Wut und Verzweiflung anfühlen - und das sieht man!
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Characteristics with angular design - Natürlichere Texte */}
      <section className="relative container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-6xl font-black text-white mb-12 text-center transform -rotate-1"
            style={{ textShadow: "3px 3px 0 #000" }}
          >
            DAS IST EXPRESSIONISMUS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="transform rotate-1 bg-gradient-to-br from-red-700 to-red-900 border-4 border-white p-8 shadow-2xl">
              <div className="w-16 h-16 bg-yellow-400 transform rotate-45 mb-4"></div>
              <h3 className="text-3xl font-black text-yellow-300 mb-4">FARBEN DIE SCHREIEN</h3>
              <p className="text-white leading-relaxed font-medium">
                Hautfarbe? Pink! Bäume? Blau! Himmel? Grün! Die Expressionisten haben Farben so benutzt, wie sie sich
                gefühlt haben - nicht wie die Realität aussah. Das Ergebnis: ziemlich krass!
              </p>
            </div>

            <div className="transform -rotate-1 bg-gradient-to-br from-orange-700 to-orange-900 border-4 border-white p-8 shadow-2xl">
              <div className="w-16 h-16 bg-red-500 transform -rotate-12 mb-4"></div>
              <h3 className="text-3xl font-black text-yellow-300 mb-4">ALLES VERZERRT</h3>
              <p className="text-white leading-relaxed font-medium">
                Gerade Linien? Langweilig! Die Expressionisten verzogen Gesichter, Gebäude, alles. Wie in einem
                Alptraum, wo nichts mehr normal aussieht. Gruselig, aber faszinierend.
              </p>
            </div>

            <div className="transform -rotate-1 bg-gradient-to-br from-yellow-600 to-yellow-800 border-4 border-white p-8 shadow-2xl">
              <div className="w-16 h-16 bg-red-600 transform rotate-45 mb-4"></div>
              <h3 className="text-3xl font-black text-red-900 mb-4">GEFÜHLE PUR</h3>
              <p className="text-red-950 leading-relaxed font-medium">
                Kennst du das Gefühl, wenn alles zu viel wird? Genau das malten die Expressionisten. Keine schöne
                Fassade, sondern das rohe, echte Innenleben - auch wenn's wehtut.
              </p>
            </div>

            <div className="transform rotate-1 bg-gradient-to-br from-red-800 to-black border-4 border-white p-8 shadow-2xl">
              <div className="w-16 h-16 bg-orange-500 transform -rotate-12 mb-4"></div>
              <h3 className="text-3xl font-black text-orange-300 mb-4">REBELLION!</h3>
              <p className="text-white leading-relaxed font-medium">
                Die Welt stand kurz vor dem Ersten Weltkrieg. Die Expressionisten spürten das und schrien es hinaus:
                gegen den Krieg, gegen die Gesellschaft, gegen alles Falsche.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Artists Section - Korrigierte Bild-URLs */}
      <section className="relative container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-6xl font-black text-white mb-12 text-center transform rotate-1"
            style={{ textShadow: "3px 3px 0 #000" }}
          >
            DIE REBELLEN
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {artists.map((artist, index) => (
              <div
                key={index}
                className={`transform ${index % 2 === 0 ? "rotate-2" : "-rotate-2"} bg-black border-4 border-white overflow-hidden shadow-2xl hover:scale-110 transition-transform`}
              >
                <div className="h-64 bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 flex items-center justify-center relative">
                  <img
                    src={`/.jpg?height=300&width=250&query=${artist.name} expressionist bold colors angular portrait`}
                    alt={artist.name}
                    className="w-full h-full object-cover mix-blend-overlay"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                <div className="p-5 bg-black">
                  <h3 className="text-xl font-black text-yellow-400 mb-2">{artist.name}</h3>
                  <p className="text-sm text-red-400 font-bold mb-1">{artist.movement}</p>
                  <p className="text-sm text-white font-medium">{artist.work}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="relative container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="transform -rotate-1 bg-black border-8 border-white p-12 shadow-2xl">
            <div className="transform rotate-1">
              <div className="flex justify-center gap-4 mb-6">
                <div className="w-8 h-8 bg-red-600 transform rotate-45"></div>
                <div className="w-8 h-8 bg-orange-500 transform -rotate-12"></div>
                <div className="w-8 h-8 bg-yellow-400 transform rotate-45"></div>
              </div>
              <blockquote className="text-4xl font-black text-white text-center leading-tight mb-8">
                "Ich male nicht, was ich sehe, sondern was ich FÜHLE!"
              </blockquote>
              <p className="text-2xl text-yellow-400 text-center font-black">— Edvard Munch</p>
            </div>
          </div>
        </div>
      </section>

      {/* Description - Natürlichere Texte */}
      <section className="relative container mx-auto px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="bg-black/90 border-4 border-white p-12 shadow-2xl">
            <h2 className="text-5xl font-black text-yellow-400 mb-8 text-center">DIE GANZE STORY</h2>
            <div className="space-y-6 text-lg text-white leading-relaxed font-medium">
              <p>
                1905, Dresden: Ein paar junge Künstler gründen "Die Brücke". Ihr Plan? Die Kunst komplett umkrempeln!
                Weg mit den alten Regeln, her mit rohen Emotionen. Ein paar Jahre später macht "Der Blaue Reiter" in
                München das Gleiche.
              </p>
              <p className="bg-red-900/50 p-4 border-l-4 border-red-500">
                Fun Fact: Der berühmteste Expressionist war eigentlich Norweger - Edvard Munch. Sein "Schrei" kennt
                jeder. Das Bild zeigt perfekt, was Expressionismus ist: pure, ungeschönte Panik.
              </p>
              <p>
                Nach dem Ersten Weltkrieg wurde der Expressionismus noch düsterer. Die Künstler hatten den Horror des
                Krieges erlebt und verarbeiteten das in ihrer Kunst. Verstörend? Ja. Aber auch unglaublich ehrlich und
                kraftvoll.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intense Footer */}
      <footer className="relative py-16 px-4 sm:px-6 text-center bg-black">
        <div className="mb-8">
          <div className="flex justify-center gap-3 sm:gap-4">
            <div className="w-10 sm:w-12 h-2 bg-red-600 transform -skew-x-12"></div>
            <div className="w-10 sm:w-12 h-2 bg-orange-500"></div>
            <div className="w-10 sm:w-12 h-2 bg-yellow-400 transform skew-x-12"></div>
          </div>
        </div>
        <Link href="/">
          <Button className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 hover:from-red-700 hover:via-orange-600 hover:to-yellow-600 text-black px-8 sm:px-10 py-6 sm:py-7 text-lg sm:text-xl rounded-none border-2 sm:border-4 border-white font-black shadow-2xl transform hover:scale-110 transition-transform">
            ZURÜCK ZUR ÜBERSICHT
          </Button>
        </Link>
      </footer>
    </div>
  )
}
