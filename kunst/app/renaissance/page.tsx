import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EpochNavigation } from "@/components/epoch-navigation"

export default function RenaissancePage() {
  const masters = [
    { name: "Leonardo da Vinci", work: "Mona Lisa", specialty: "Das Universalgenie - konnte einfach alles" },
    { name: "Michelangelo", work: "Die Erschaffung Adams", specialty: "Der Perfektionist der menschlichen Form" },
    { name: "Raffael", work: "Die Schule von Athen", specialty: "Der Meister der Harmonie und Schönheit" },
  ]

  const principles = [
    { title: "Perspektive", desc: "Endlich wussten Künstler, wie man Tiefe malt - ein echter Gamechanger!" },
    { title: "Proportion", desc: "Der perfekte menschliche Körper nach mathematischen Regeln" },
    { title: "Humanismus", desc: "Der Mensch rückt ins Zentrum - nicht mehr nur Gott und die Kirche" },
    { title: "Naturalismus", desc: "Malen, wie die Dinge wirklich aussehen - keine flachen Figuren mehr" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      <EpochNavigation currentEpoch="Renaissance" />

      <header className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-20">
        <div className="max-w-5xl mx-auto text-center">
          <div className="border-2 sm:border-4 border-amber-600 rounded-lg p-6 sm:p-10 md:p-12 bg-white/80 shadow-2xl">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-amber-900 mb-4 sm:mb-6 text-balance leading-tight">
              RENAISSANCE
            </h1>
            <div className="w-24 sm:w-32 h-1 bg-amber-600 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-xl sm:text-2xl text-amber-800 mb-3 sm:mb-4 font-semibold">1400 - 1600</p>
            <p className="text-base sm:text-lg md:text-xl text-amber-900 leading-relaxed max-w-3xl mx-auto text-pretty">
              Die "Wiedergeburt" - als Europa aufwachte und sagte: "Hey, die alten Griechen und Römer hatten echt coole
              Ideen!" Plötzlich wurde Kunst zur Wissenschaft und Wissenschaft zur Kunst.
            </p>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-amber-900 mb-8 sm:mb-12 text-center text-balance">
            Was machte die Renaissance besonders?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-100 to-yellow-100 border-2 border-amber-400 rounded-lg p-6 sm:p-8 text-center shadow-lg"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-600 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center">
                  <span className="text-xl sm:text-2xl font-bold text-white">{index + 1}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-900 mb-2 sm:mb-3">
                  {principle.title}
                </h3>
                <p className="text-sm sm:text-base text-amber-800 leading-relaxed">{principle.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 bg-gradient-to-b from-transparent to-amber-100/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-amber-900 mb-3 sm:mb-4 text-center text-balance">
            Die Superstars
          </h2>
          <div className="w-24 sm:w-32 h-1 bg-amber-600 mx-auto mb-8 sm:mb-12"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {masters.map((master, index) => (
              <div
                key={index}
                className="bg-white border-2 sm:border-4 border-amber-600 rounded-lg overflow-hidden shadow-xl"
              >
                <div className="h-56 sm:h-64 bg-gradient-to-br from-amber-200 to-yellow-200 flex items-center justify-center overflow-hidden">
                  <img
                    src={`/.jpg?height=300&width=300&query=${master.name} Renaissance portrait classical style`}
                    alt={master.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6 text-center bg-amber-50">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-900 mb-2 text-balance">
                    {master.name}
                  </h3>
                  <p className="text-sm sm:text-base text-amber-700 font-semibold mb-2">{master.specialty}</p>
                  <p className="text-sm text-amber-800 italic">Meisterwerk: {master.work}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="border-4 sm:border-8 border-double border-amber-600 bg-white/90 p-6 sm:p-10 md:p-12 rounded-lg shadow-2xl">
            <blockquote className="text-2xl sm:text-3xl font-serif text-center text-amber-900 leading-relaxed text-balance">
              "Die Malerei ist Poesie, die man sieht, und die Poesie ist Malerei, die man hört."
            </blockquote>
            <p className="text-lg sm:text-xl text-amber-800 mt-4 sm:mt-6 text-center font-semibold">
              — Leonardo da Vinci
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white/80 border-2 border-amber-400 rounded-lg p-6 sm:p-8 shadow-lg">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-900 mb-3 sm:mb-4 text-balance">
                Warum "Wiedergeburt"?
              </h3>
              <p className="text-sm sm:text-base text-amber-900 leading-relaxed">
                Nach dem Mittelalter schauten die Italiener auf die Ruinen um sich herum und dachten: "Die alten Römer
                konnten ja voll gut bauen!" Also begannen sie, antike Texte zu studieren und deren Ideen
                wiederzubeleben. Plötzlich war es cool, den Menschen und seine Fähigkeiten zu feiern.
              </p>
            </div>
            <div className="bg-white/80 border-2 border-amber-400 rounded-lg p-6 sm:p-8 shadow-lg">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-900 mb-3 sm:mb-4 text-balance">
                Kunst trifft Wissenschaft
              </h3>
              <p className="text-sm sm:text-base text-amber-900 leading-relaxed">
                Leonardo da Vinci war nicht nur Maler - er sezierte Leichen, um Muskeln zu verstehen, und entwarf
                Flugmaschinen! Renaissance-Künstler waren echte Nerds: Sie berechneten Perspektiven mathematisch und
                studierten Licht und Schatten wie Physiker.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto bg-gradient-to-b from-amber-100 to-yellow-100 border-2 sm:border-4 border-amber-600 rounded-lg p-6 sm:p-10 md:p-12 shadow-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-900 mb-4 sm:mb-6 text-balance">
            Das Erbe lebt weiter
          </h2>
          <p className="text-base sm:text-lg text-amber-900 leading-relaxed text-pretty">
            Die Renaissance hat unsere Welt für immer verändert. Die Idee, dass Menschen durch Wissen und Können Großes
            erreichen können, stammt aus dieser Zeit. Und die Meisterwerke? Die hängen heute in den größten Museen der
            Welt und ziehen Millionen Besucher an. Nicht schlecht für ein paar Italiener vor 500 Jahren!
          </p>
        </div>
      </section>

      <footer className="py-12 px-4 sm:px-6 text-center border-t-2 border-amber-300">
        <Link href="/">
          <Button className="bg-amber-800 hover:bg-amber-900 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-lg border-2 border-amber-900 shadow-lg hover:shadow-xl transition-all">
            Weitere Epochen entdecken
          </Button>
        </Link>
      </footer>
    </div>
  )
}
