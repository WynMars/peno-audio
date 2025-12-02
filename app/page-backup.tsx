import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">
      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-black">
          <div className="absolute inset-0 opacity-30 bg-gradient-to-br from-blue-900 via-purple-900 to-black"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-7xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">
            PENO AUDIO
          </h1>
          <p className="text-3xl md:text-5xl mb-4 font-light">
            Precision Audio Engineering
          </p>
          <p className="text-xl md:text-2xl mb-12 text-gray-300">
            From Flagship IEMs to Studio Reference Headphones
          </p>
        </div>
      </header>

      {/* Product Showcase Section */}
      <section className="py-24 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 bg-gradient-to-r from-purple-400 to-blue-600 bg-clip-text text-transparent">
            Our Flagship Collection
          </h2>

          {/* H26 - 26-Driver Flagship */}
          <div className="mb-32">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <Image
                  src="/images/h26-product-new.png"
                  alt="Peno H26 26-Driver IEM"
                  width={1000}
                  height={1000}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div>
                <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">
                  Peno H26
                </h3>
                <p className="text-2xl text-purple-400 mb-6">26-Driver Flagship IEM</p>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Experience audio perfection with <strong className="text-white">26 meticulously tuned drivers</strong> (13 per side): 1× 8mm JBL dynamic driver + 12× premium Knowles & Sonion balanced armatures. This hybrid configuration delivers uncompromising resolution, massive soundstage, and physical surround sound that wireless earbuds simply cannot match.
                </p>
                <div className="bg-gray-800/50 rounded-xl p-6 mb-6">
                  <h4 className="text-xl font-semibold text-orange-400 mb-4">🎯 Key Features</h4>
                  <ul className="space-y-3 text-base text-gray-300">
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-3 font-bold">✓</span>
                      <span><strong>Gaming Dominance:</strong> Pinpoint positional audio for FPS games (Call of Duty, Valorant, CS:GO). Zero latency, perfect for PC & PS5</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-3 font-bold">✓</span>
                      <span><strong>6-Way Crossover:</strong> Precision frequency distribution across 5Hz-44kHz with 6 independent sound tubes</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-3 font-bold">✓</span>
                      <span><strong>Medical-Grade Build:</strong> 4th Gen DLP 3D printing, EU Class IIA certified resin, carbon fiber shells</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-3 font-bold">✓</span>
                      <span><strong>Audiophile Endgame:</strong> 125dB sensitivity, 20Ω impedance. Perfect for cable rolling & amp pairing</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-3 font-bold">✓</span>
                      <span><strong>Universal Compatibility:</strong> MMCX/0.78mm 2-pin, 3.5mm/4.4mm balanced. Works with all devices</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105">
                    Amazon (Coming Soon)
                  </button>
                  <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all border border-gray-600">
                    eBay (Coming Soon)
                  </button>
                  <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all border border-gray-600">
                    Walmart (Coming Soon)
                  </button>
                </div>
              </div>
            </div>

            {/* H26 Scenarios */}
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/h26-pc-gaming.png"
                  alt="H26 PC Gaming"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-orange-400">PC Gaming Dominance</h4>
                  <p className="text-sm text-gray-300">Pinpoint positional audio</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/h26-ps5-gaming.png"
                  alt="H26 PS5 Gaming"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-blue-400">PS5 Audio Ceiling</h4>
                  <p className="text-sm text-gray-300">Tempest 3D AudioTech</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/h26-home-theater.png"
                  alt="H26 Home Theater"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-purple-400">Cinematic Immersion</h4>
                  <p className="text-sm text-gray-300">360° soundstage</p>
                </div>
              </div>
            </div>
          </div>

          {/* H14 - 14-Driver Hybrid */}
          <div className="mb-32">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div className="md:order-2">
                <Image
                  src="/images/h14-product-new.png"
                  alt="Peno H14 14-Driver IEM"
                  width={1000}
                  height={1000}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="md:order-1">
                <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
                  Peno H14
                </h3>
                <p className="text-2xl text-green-400 mb-6">14-Driver Hybrid IEM</p>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  The perfect balance between performance and practicality. <strong className="text-white">14 precision drivers</strong> (7 per side): 2× dynamic drivers for impactful bass + 5× balanced armatures for detailed mids and sparkling highs. Ideal for music lovers and mobile gamers seeking natural, fatigue-free sound.
                </p>
                <div className="bg-gray-800/50 rounded-xl p-6 mb-6">
                  <h4 className="text-xl font-semibold text-green-400 mb-4">🎵 Key Features</h4>
                  <ul className="space-y-3 text-base text-gray-300">
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Versatile Performance:</strong> Perfect for music (all genres) and mobile gaming (Genshin Impact, PUBG, COD Mobile)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Balanced Sound:</strong> Rich bass, natural mids, smooth treble. 10Hz-40kHz range with 4-way crossover</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Stunning Marble Shells:</strong> Translucent green/black resin with visible drivers. Gold "Z" logo. Lightweight & comfortable</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Easy to Drive:</strong> 16Ω impedance, 108dB sensitivity. Works great with smartphones, tablets, laptops</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Plug-and-Play:</strong> MMCX/0.78mm 2-pin, 3.5mm/4.4mm cables. Compatible with all devices</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105">
                    Amazon (Coming Soon)
                  </button>
                  <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all border border-gray-600">
                    eBay (Coming Soon)
                  </button>
                  <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all border border-gray-600">
                    Walmart (Coming Soon)
                  </button>
                </div>
              </div>
            </div>

            {/* H14 Scenarios */}
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/h14-audiophile-listening.png"
                  alt="H14 Music Listening"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-green-400">Audiophile Listening</h4>
                  <p className="text-sm text-gray-300">Rich, balanced sound</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/h14-mobile-gaming.png"
                  alt="H14 Mobile Gaming"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-blue-400">Mobile Gaming</h4>
                  <p className="text-sm text-gray-300">Portable performance</p>
                </div>
              </div>
            </div>
          </div>

          {/* HD600 - Studio Reference Headphones */}
          <div className="mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <Image
                  src="/images/hd600-product-authentic.jpg"
                  alt="Peno HD600 Headphones"
                  width={2292}
                  height={3000}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div>
                <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent">
                  Peno HD600
                </h3>
                <p className="text-2xl text-yellow-400 mb-6">Open-Back Studio Reference</p>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Professional-grade open-back headphones for critical listening. <strong className="text-white">Neutral reference sound</strong> trusted by studio engineers and audiophiles worldwide for mixing, mastering, and pure musical enjoyment.
                </p>
                <ul className="space-y-3 text-lg text-gray-300 mb-8">
                  <li className="flex items-start">
                    <span className="text-yellow-400 mr-3">•</span>
                    <span>Open-back design for natural, spacious soundstage</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-400 mr-3">•</span>
                    <span>Exceptional clarity and detail retrieval</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-400 mr-3">•</span>
                    <span>Velour earpads, replaceable cable, durable construction</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-400 mr-3">•</span>
                    <span>Frequency Response: 12-40kHz | Impedance: 300Ω</span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105">
                    Amazon (Coming Soon)
                  </button>
                  <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all border border-gray-600">
                    eBay (Coming Soon)
                  </button>
                  <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all border border-gray-600">
                    Walmart (Coming Soon)
                  </button>
                </div>
              </div>
            </div>

            {/* HD600 Scenarios */}
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/hd600-studio-production.png"
                  alt="HD600 Studio Production"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-yellow-400">Studio Production</h4>
                  <p className="text-sm text-gray-300">Professional monitoring</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/hd600-home-audiophile.png"
                  alt="HD600 Home Listening"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-orange-400">Audiophile Listening</h4>
                  <p className="text-sm text-gray-300">Pure musical enjoyment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Peno Audio */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Why Choose Peno Audio
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Physical Surround Sound</h3>
              <p className="text-gray-300">
                Multiple precision drivers create true spatial audio through physics, not algorithms. Experience sound the way artists intended.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Medical-Grade Construction</h3>
              <p className="text-gray-300">
                EU Class IIA certified materials, 4th generation 3D printing technology, and ergonomic design for all-day comfort.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-green-400">Audiophile Endgame</h3>
              <p className="text-gray-300">
                Cable rolling, amp pairing, source matching—unlock the true high-fidelity experience with equipment that reveals every detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            © 2024 Peno Audio. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Amazon, eBay, and Walmart availability coming soon
          </p>
        </div>
      </footer>
    </div>
  );
}
