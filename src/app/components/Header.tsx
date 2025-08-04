import Link from 'next/link'

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-10 bg-gray-200 backdrop-blur-sm">
      <nav className="relative container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/video" className="font-[Open_Sans] text-xl text-gray-800 hover:text-gray-600 transition-colors font-light tracking-wide">
              VIDEO
            </Link>
            <Link href="/diseno" className="font-[Open_Sans] text-xl text-gray-800 hover:text-gray-600 transition-colors font-light tracking-wide">
              DISEÑO
            </Link>
            <Link href="/fotografia" className="font-[Open_Sans] text-xl text-gray-800 hover:text-gray-600 transition-colors font-light tracking-wide">
              FOTOGRAFÍA
            </Link>
          </div>
          <Link
            href="/"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl font-light tracking-widest text-gray-800 z-10"
          >
            MAKI CUBERO
          </Link>
          <div className="flex items-center space-x-8">
            <Link href="/sobre-mi" className="font-[Open_Sans] text-xl text-gray-800 hover:text-gray-600 transition-colors font-light tracking-wide">
              SOBRE MI
            </Link>
            <Link href="/contacto" className="font-[Open_Sans] text-xl text-gray-800 hover:text-gray-600 transition-colors font-light tracking-wide">
              CONTACTO
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}