import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EpochNavigation } from "@/components/epoch-navigation"

export default function ModernePage() {
  const movements = [
    { name: "Kubismus", artists: "Picasso, Braque", years: "1907-1920" },
    { name: "Surrealismus", artists: "Dalí, Magritte", years: "1920-1940" },
    { name: "Abstrakte Kunst", artists: "Mondrian, Kandinsky", years: "1910-1960" },
    { name: "Pop Art", artists: "Warhol, Lichtenstein", years: "1950-1970" },
    { name: "Minimalismus", artists: "Judd, Andre", years: "1960-1980" },
    { name: "Konzeptkunst", artists: "Kosuth, Weiner", years: "1960-heute" },
  ]

  return (
    <div className="min-h-screen bg-white">
      <EpochNavigation currentEpoch="Moderne" />

      <header className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-black mb-6 sm:mb-8 tracking-tight leading-tight">
            MODERNE
          </h1>
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="w-2 h-2 bg-black"></div>
            <p className="text-lg sm:text-xl text-gray-600 font-light">1900 - HEUTE</p>
            <div className="w-2 h-2 bg-black"></div>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed font-light max-w-2xl mx-auto text-pretty">
            Ab jetzt gilt: Regeln sind da, um gebrochen zu werden! Die Moderne fragt nicht mehr "Wie malt man richtig?"
            sondern "Was ist Kunst überhaupt?" - und diese Frage ist immer noch offen.
          </p>
        </div>
      </header>

      {/* Abstract geometric section */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black">
            <div className="bg-white p-12 flex items-center justify-center aspect-square">
              <div className="w-32 h-32 bg-black"></div>
            </div>
            <div className="bg-black p-12 flex items-center justify-center aspect-square">
              <div className="w-32 h-32 border-4 border-white"></div>
            </div>
            <div className="bg-white p-12 flex items-center justify-center aspect-square">
              <div className="w-32 h-32 rounded-full bg-gray-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Characteristics - Natürlichere Texte */}
      <section className="container mx-auto px-6 py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-light text-black mb-16 text-center">Was macht die Moderne aus?</h2>

          <div className="space-y-12">
            <div className="flex gap-8 items-start">
              <div className="w-24 h-24 bg-black flex-shrink-0"></div>
              <div>
                <h3 className="text-2xl font-light text-black mb-3">Abstraktion - oder: Weg mit dem Gegenstand!</h3>
                <p className="text-gray-700 leading-relaxed font-light">
                  Wozu etwas Erkennbares malen? Kandinsky, Mondrian und Co. sagten: Formen und Farben können für sich
                  allein stehen. Ein rotes Quadrat ist ein rotes Quadrat - fertig.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="w-24 h-24 border-4 border-black flex-shrink-0"></div>
              <div>
                <h3 className="text-2xl font-light text-black mb-3">Die Idee zählt</h3>
                <p className="text-gray-700 leading-relaxed font-light">
                  In der Konzeptkunst kann das Kunstwerk ein Satz an der Wand sein. Oder eine Anleitung. Oder... nichts
                  Sichtbares. Verrückt? Vielleicht. Aber es stellt spannende Fragen!
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="w-24 h-24 bg-gray-300 flex-shrink-0"></div>
              <div>
                <h3 className="text-2xl font-light text-black mb-3">Alles ist möglich</h3>
                <p className="text-gray-700 leading-relaxed font-light">
                  Öl auf Leinwand? Klar. Aber auch Müll, Neonröhren, der eigene Körper, Videos, sogar NFTs. Moderne
                  Künstler arbeiten mit allem, was sie in die Finger kriegen.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="w-24 h-24 rounded-full bg-black flex-shrink-0"></div>
              <div>
                <h3 className="text-2xl font-light text-black mb-3">Kunst mit Message</h3>
                <p className="text-gray-700 leading-relaxed font-light">
                  Klimakrise, Rassismus, Kapitalismus - zeitgenössische Kunst nimmt sich die großen Themen vor. Sie will
                  nicht nur schön sein, sondern zum Nachdenken anregen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Movements Grid */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-light text-black mb-16 text-center">Die wichtigsten Strömungen</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {movements.map((movement, index) => (
              <div
                key={index}
                className="border border-gray-300 p-8 hover:bg-black hover:text-white transition-colors group"
              >
                <div className="mb-6">
                  <div className="text-4xl font-light text-gray-300 group-hover:text-gray-700">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
                <h3 className="text-2xl font-light mb-3">{movement.name}</h3>
                <p className="text-sm mb-2 opacity-70">{movement.artists}</p>
                <p className="text-sm opacity-50">{movement.years}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="container mx-auto px-6 py-16 bg-black text-white">
        <div className="max-w-3xl mx-auto text-center py-12">
          <blockquote className="text-3xl font-light leading-relaxed mb-8">
            "Alles, was du dir vorstellen kannst, ist real."
          </blockquote>
          <p className="text-lg font-light text-gray-400">— Pablo Picasso</p>
        </div>
      </section>

      {/* Timeline - Natürlichere Texte */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-light text-black mb-16 text-center">100 Jahre Revolution</h2>

          <div className="space-y-8">
            <div className="border-l-4 border-black pl-8 py-4">
              <h3 className="text-2xl font-light text-black mb-2">Die wilden Anfänge (1900-1940)</h3>
              <p className="text-gray-700 leading-relaxed font-light">
                Picasso zerlegte Gesichter in Dreiecke (Kubismus), Duchamp stellte ein Urinal ins Museum (Dadaismus),
                und Dalí malte schmelzende Uhren (Surrealismus). Die Kunstwelt stand Kopf!
              </p>
            </div>

            <div className="border-l-4 border-gray-400 pl-8 py-4">
              <h3 className="text-2xl font-light text-black mb-2">Amerika übernimmt (1945-1970)</h3>
              <p className="text-gray-700 leading-relaxed font-light">
                Nach dem Krieg wurde New York zur Kunsthauptstadt. Pollock kleckste riesige Leinwände voll, Warhol malte
                Suppendosen und Marilyn Monroe. Kunst wurde Pop!
              </p>
            </div>

            <div className="border-l-4 border-gray-300 pl-8 py-4">
              <h3 className="text-2xl font-light text-black mb-2">Alles wird möglich (1970-2000)</h3>
              <p className="text-gray-700 leading-relaxed font-light">
                Performance, Installation, Video - plötzlich konnte alles Kunst sein. Künstler wie Marina Abramović
                machten ihren eigenen Körper zum Material. Grenzen? Gibt's nicht mehr.
              </p>
            </div>

            <div className="border-l-4 border-gray-200 pl-8 py-4">
              <h3 className="text-2xl font-light text-black mb-2">Heute und morgen</h3>
              <p className="text-gray-700 leading-relaxed font-light">
                NFTs, KI-generierte Kunst, virtuelle Realität - die Technik verändert alles. Aber die Grundfrage bleibt:
                Was wollen wir sagen? Und wer hört zu?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Description - Natürlichere Texte */}
      <section className="container mx-auto px-6 py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light text-black mb-8 text-center">Die ewige Frage</h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed font-light">
            <p>
              "Ist das Kunst oder kann das weg?" - diesen Satz hört man oft in modernen Museen. Und ehrlich? Die Frage
              ist berechtigt! Die Moderne hat die Definition von Kunst komplett gesprengt.
            </p>
            <p>
              Aber genau das ist auch das Spannende: Kunst ist nicht mehr nur etwas fürs Museum. Sie ist überall - in
              der Straße, im Internet, in deinem Smartphone. Jeder kann heute Künstler sein.
            </p>
            <p>
              Eine Sache hat sich aber nicht geändert: Gute Kunst lässt dich was fühlen. Ob du's magst oder hasst, ob du
              lachst oder nachdenkst - solange es dich nicht kaltlässt, hat die Kunst ihren Job gemacht.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 px-4 sm:px-6 text-center">
        <Link href="/">
          <Button className="bg-black hover:bg-gray-800 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg shadow-lg hover:shadow-xl transition-all">
            Zurück zur Übersicht
          </Button>
        </Link>
      </footer>
    </div>
  )
}
