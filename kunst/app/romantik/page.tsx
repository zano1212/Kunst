import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EpochNavigation } from "@/components/epoch-navigation"

export default function RomantikPage() {
  const artists = [
    {
      name: "Caspar David Friedrich",
      years: "1774-1840",
      work: "Wanderer über dem Nebelmeer",
      description:
        "Der Mann mit den nebligen Bergen! Friedrich malte am liebsten einsame Figuren, die in die Ferne starren. Klingt melancholisch? War es auch - aber auf die schönste Art.",
      image: "caspar david friedrich romantic painter portrait",
    },
    {
      name: "William Turner",
      years: "1775-1851",
      work: "Der Temeraire",
      description:
        "Turner war der Meister des Lichts. Seine Bilder sehen manchmal aus wie Farbexplosionen - Stürme, Sonnenuntergänge, das volle Programm. Fast schon impressionistisch, bevor es Impressionismus gab!",
      image: "william turner english romantic painter portrait",
    },
    {
      name: "Eugène Delacroix",
      years: "1798-1863",
      work: "Die Freiheit führt das Volk",
      description:
        "Delacroix liebte es dramatisch. Sein berühmtestes Bild zeigt eine Frau mit Fahne auf den Barrikaden - Revolution pur! Er hat die Farben so intensiv gemacht, dass man die Energie förmlich spürt.",
      image: "eugene delacroix french romantic painter portrait",
    },
    {
      name: "John Constable",
      years: "1776-1837",
      work: "Der Heuwagen",
      description:
        "Constable malte die englische Landschaft so liebevoll, dass man fast das Gras riechen kann. Keine dramatischen Szenen, sondern pure Naturschönheit - Wolken, Felder, Bauernhäuser.",
      image: "john constable english landscape painter portrait",
    },
    {
      name: "Francisco Goya",
      years: "1746-1828",
      work: "Der Schlaf der Vernunft gebiert Ungeheuer",
      description:
        "Goya war der dunkle Poet unter den Romantikern. Seine späten Werke sind richtig gruselig - Monster, Alpträume, Krieg. Er zeigte die Schattenseiten der menschlichen Seele.",
      image: "francisco goya spanish romantic painter portrait",
    },
    {
      name: "Théodore Géricault",
      years: "1791-1824",
      work: "Das Floß der Medusa",
      description:
        "Géricault malte echte Skandale! Sein Floß der Medusa zeigt Schiffbrüchige im Überlebenskampf - basierend auf einer wahren Geschichte, die die französische Regierung vertuschen wollte.",
      image: "theodore gericault french romantic painter portrait",
    },
  ]

  const characteristics = [
    "Gefühle stehen im Mittelpunkt - nicht der Verstand",
    "Die Natur als mächtiges, fast mystisches Wesen",
    "Sehnsucht nach fernen Orten und vergangenen Zeiten",
    "Das Individuum und seine innere Welt",
    "Liebe zu Mythen, Sagen und Legenden",
    "Dramatische Stimmungen: Melancholie, Ekstase, Einsamkeit",
    "Die Nacht, der Nebel, das Geheimnisvolle",
    "Ablehnung der kalten Vernunft der Aufklärung",
  ]

  const masterworks = [
    {
      title: "Wanderer über dem Nebelmeer",
      artist: "Caspar David Friedrich",
      year: "1818",
      description:
        "Das ikonischste Bild der Romantik! Ein Mann steht auf einem Felsen und blickt über ein Nebelmeer. Was denkt er? Das wissen wir nicht - und genau das macht es so faszinierend.",
      image: "wanderer above sea of fog romantic painting landscape",
    },
    {
      title: "Die Freiheit führt das Volk",
      artist: "Eugène Delacroix",
      year: "1830",
      description:
        "Die berühmteste Revolutionsszene der Kunstgeschichte. Eine barbusige Frau mit französischer Flagge führt das Volk in den Kampf. Kraftvoll, emotional, unvergesslich.",
      image: "liberty leading the people delacroix romantic painting",
    },
    {
      title: "Das Floß der Medusa",
      artist: "Théodore Géricault",
      year: "1819",
      description:
        "Ein riesiges Gemälde über eine echte Tragödie: Schiffbrüchige auf einem Floß, dem Tod nahe. Géricault studierte sogar echte Leichen, um es realistisch zu malen. Krass, oder?",
      image: "raft of medusa gericault romantic dramatic painting",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-green-50 to-blue-50">
      <EpochNavigation currentEpoch="Romantik" />

      {/* Hero Section with Parallax Effect - Korrigierte Bild-URL */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/romantic-misty-mountain-landscape-dramatic-sunset-.jpg" alt="Romantische Landschaft" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 via-blue-900/40 to-blue-100" />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 pt-32 pb-20 sm:pt-40 sm:pb-28 text-center">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-bold text-white mb-6 text-balance leading-[1.1] drop-shadow-2xl">
              Romantik
            </h1>
            <p className="text-2xl sm:text-3xl md:text-4xl text-blue-100 mb-4 italic drop-shadow-lg">1790 - 1850</p>
            <p className="text-lg sm:text-xl md:text-2xl text-white leading-relaxed text-pretty max-w-4xl mx-auto drop-shadow-lg">
              Stell dir vor, du stehst allein auf einem Berg und schaust in einen endlosen Nebel. Genau dieses Gefühl -
              diese Mischung aus Ehrfurcht und Melancholie - das ist Romantik.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 max-w-7xl">
        {/* Introduction - Natürlichere Texte */}
        <section className="max-w-4xl mx-auto mb-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-blue-900 mb-8 text-balance">
              Was war eigentlich los?
            </h2>
            <div className="space-y-6 text-base sm:text-lg md:text-xl text-blue-900 leading-relaxed">
              <p className="text-pretty">
                Die Romantiker hatten die Nase voll. Überall redeten die Leute nur noch von Vernunft, Wissenschaft und
                Fortschritt - die Aufklärung war auf dem Höhepunkt. Aber was ist mit Gefühlen? Mit Träumen? Mit dem
                Geheimnisvollen? Genau das wollten die romantischen Künstler zurückbringen.
              </p>
              <p className="text-pretty">
                Statt antiker Tempel malten sie lieber verfallene Burgen im Mondschein. Statt perfekter Proportionen
                zeigten sie wilde Stürme und einsame Wanderer. Die Natur war für sie nicht nur Kulisse - sie war
                mächtig, erhaben, fast göttlich.
              </p>
              <p className="text-pretty">
                Und das Beste? Die Romantiker liebten das Unvollendete, das Geheimnisvolle. Ein Bild musste nicht alles
                zeigen. Es durfte Fragen offenlassen und die Fantasie anregen. Ziemlich modern, wenn man so darüber
                nachdenkt!
              </p>
            </div>
          </div>
        </section>

        {/* Masterworks Gallery - Korrigierte Bild-URLs */}
        <section className="mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-blue-900 mb-12 text-center text-balance">
            Die Highlights
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {masterworks.map((work, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow"
              >
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img
                    src={`/.jpg?height=600&width=480&query=${work.image}`}
                    alt={work.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-blue-900 mb-2 text-balance">
                    {work.title}
                  </h3>
                  <p className="text-base sm:text-lg text-blue-700 mb-1">
                    {work.artist}, {work.year}
                  </p>
                  <p className="text-sm sm:text-base text-blue-800 leading-snug mt-3">{work.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Characteristics - Neuer Titel */}
        <section className="mb-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-blue-900 mb-12 text-center text-balance">
              Woran erkennst du Romantik?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {characteristics.map((char, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-200/70 to-green-100/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl text-green-700 mt-1 flex-shrink-0">✦</span>
                    <span className="text-base sm:text-lg text-blue-900 leading-relaxed font-medium">{char}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Artists Section - Korrigierte Bild-URLs und neuer Titel */}
        <section className="mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-blue-900 mb-12 text-center text-balance">
            Die wichtigsten Künstler
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artists.map((artist, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-200 to-green-100 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02] duration-300"
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src={`/.jpg?height=400&width=300&query=${artist.image}`}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-blue-900 mb-2 text-balance">
                    {artist.name}
                  </h3>
                  <p className="text-base sm:text-lg text-blue-700 font-semibold mb-3">{artist.years}</p>
                  <p className="text-sm sm:text-base text-blue-800 italic mb-3">Bekanntes Werk: {artist.work}</p>
                  <p className="text-sm sm:text-base text-blue-900 leading-snug">{artist.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quote Section */}
        <section className="max-w-4xl mx-auto mb-20">
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-xl text-center">
            <blockquote className="text-2xl sm:text-3xl md:text-4xl font-serif italic text-blue-900 leading-relaxed text-balance mb-6">
              "Die Kunst ist die Vermittlerin des Unaussprechlichen."
            </blockquote>
            <p className="text-xl sm:text-2xl text-blue-700 font-semibold">— Johann Wolfgang von Goethe</p>
          </div>
        </section>

        {/* Historical Context - Natürlichere Texte */}
        <section className="max-w-5xl mx-auto mb-20">
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-3xl p-8 sm:p-12 shadow-xl">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-blue-900 mb-8 text-balance">
              Was damals so los war
            </h2>
            <div className="space-y-6 text-base sm:text-lg text-blue-900 leading-relaxed">
              <p className="text-pretty">
                Ende des 18. Jahrhunderts war Europa im Umbruch. Die Französische Revolution hatte gerade die alte
                Ordnung gestürzt, Napoleon zog durch Europa, und überall rauchten die ersten Fabriken. Eine verrückte
                Zeit!
              </p>
              <p className="text-pretty">
                Viele Menschen sehnten sich nach Ruhe und Natur - als Gegenpol zum ganzen Chaos. Die Romantiker gaben
                ihnen genau das: Bilder von unberührten Landschaften, mittelalterlichen Ruinen und stillen Momenten der
                Besinnung.
              </p>
              <p className="text-pretty">
                Interessant: Die Romantik war nicht nur eine Kunstrichtung, sondern eine ganze Lebenseinstellung. Sie
                beeinflusste Musik (Beethoven, Schubert), Literatur (Goethe, die Brüder Grimm) und sogar die
                Philosophie. Ein echtes Gesamtkunstwerk!
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 px-4 sm:px-6 text-center bg-gradient-to-b from-transparent to-blue-100">
        <Link href="/">
          <Button className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105">
            Weitere Epochen entdecken
          </Button>
        </Link>
      </footer>
    </div>
  )
}
