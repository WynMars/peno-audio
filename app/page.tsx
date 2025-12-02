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
                
                {/* E-commerce Platform Buttons with Logos */}
                <div className="mb-4">
                  <p className="text-sm text-gray-400 mb-3">Available on:</p>
                  <div className="flex flex-wrap gap-4">
                    <Link href="https://a.co/d/fVcSKDe" target="_blank" rel="noopener noreferrer" className="group">
                      <div className="bg-white hover:bg-gray-100 rounded-lg overflow-hidden transition-all transform hover:scale-105 shadow-lg hover:shadow-xl w-40 h-16">
                        <Image
                          src="/images/platforms/amazon-button.png"
                          alt="Buy on Amazon"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Link>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/ebay-button.png"
                          alt="Coming Soon on eBay"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/walmart-button.png"
                          alt="Coming Soon on Walmart"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/tiktok-shop-button.png"
                          alt="Coming Soon on TikTok Shop"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                  </div>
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
                  <h4 className="text-xl font-bold text-white">PC Gaming Perfection</h4>
                  <p className="text-sm text-gray-300">Dominate FPS with pinpoint audio</p>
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
                  <h4 className="text-xl font-bold text-white">PS5 Audio Ceiling</h4>
                  <p className="text-sm text-gray-300">Zero latency, pure advantage</p>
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
                  <h4 className="text-xl font-bold text-white">Cinematic Immersion</h4>
                  <p className="text-sm text-gray-300">Your personal theater</p>
                </div>
              </div>
            </div>
          </div>

          {/* H14 - 14-Driver Hybrid */}
          <div className="mb-32">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div className="order-2 md:order-1">
                <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
                  Peno H14
                </h3>
                <p className="text-2xl text-purple-400 mb-6">14-Driver Hybrid IEM</p>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Perfectly tuned hybrid configuration with <strong className="text-white">14 precision drivers</strong> (7 per side): 2× dynamic drivers + 5× balanced armatures. Delivers balanced excellence for music lovers and mobile gamers who demand versatility without compromise.
                </p>
                <div className="bg-gray-800/50 rounded-xl p-6 mb-6">
                  <h4 className="text-xl font-semibold text-green-400 mb-4">🎵 Key Features</h4>
                  <ul className="space-y-3 text-base text-gray-300">
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Versatile Performance:</strong> Perfect for all music genres & mobile gaming (Genshin Impact, PUBG Mobile, COD Mobile)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Balanced Sound:</strong> Rich bass, natural mids, smooth highs. 10Hz-40kHz frequency response with 4-way crossover</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Stunning Design:</strong> Translucent marble pattern resin shells (green/black variants) showcase internal drivers</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Easy to Drive:</strong> 108dB sensitivity, 16Ω impedance. Plug-and-play with smartphones, tablets, gaming handhelds</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3 font-bold">✓</span>
                      <span><strong>Complete Package:</strong> MMCX/0.78mm 2-pin, 3.5mm/4.4mm cables, premium carrying case, multiple ear tips</span>
                    </li>
                  </ul>
                </div>
                
                {/* E-commerce Platform Buttons with Logos */}
                <div className="mb-4">
                  <p className="text-sm text-gray-400 mb-3">Available on:</p>
                  <div className="flex flex-wrap gap-4">
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/amazon-button.png"
                          alt="Coming Soon on Amazon"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/ebay-button.png"
                          alt="Coming Soon on eBay"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/walmart-button.png"
                          alt="Coming Soon on Walmart"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/tiktok-shop-button.png"
                          alt="Coming Soon on TikTok Shop"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <Image
                  src="/images/h14-product-new.jpg"
                  alt="Peno H14 14-Driver IEM"
                  width={1000}
                  height={1000}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            {/* H14 Scenarios */}
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/h14-audiophile-listening.png"
                  alt="H14 Audiophile Listening"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-white">Audiophile Listening</h4>
                  <p className="text-sm text-gray-300">Balanced sound for all genres</p>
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
                  <h4 className="text-xl font-bold text-white">Mobile Gaming</h4>
                  <p className="text-sm text-gray-300">Zero latency on the go</p>
                </div>
              </div>
            </div>
          </div>

          {/* HD600 - Open-Back Studio Reference */}
          <div className="mb-32">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <Image
                  src="/images/hd600-product-new.png"
                  alt="Peno HD600 Open-Back Headphones"
                  width={1000}
                  height={1000}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div>
                <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent">
                  Peno HD600
                </h3>
                <p className="text-2xl text-purple-400 mb-6">Open-Back Studio Reference</p>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Professional open-back design with <strong className="text-white">premium dynamic drivers</strong> and walnut wood earcups. The HD600 delivers natural, transparent sound reproduction that reveals every detail in your music, perfect for critical listening, mixing, and mastering.
                </p>
                <div className="bg-gray-800/50 rounded-xl p-6 mb-6">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-4">🎧 Key Features</h4>
                  <ul className="space-y-3 text-base text-gray-300">
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-3 font-bold">✓</span>
                      <span><strong>Studio Reference Sound:</strong> Flat frequency response, exceptional clarity. Trusted by audio professionals worldwide</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-3 font-bold">✓</span>
                      <span><strong>Open-Back Design:</strong> Natural soundstage, zero ear fatigue. Perfect for long listening sessions</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-3 font-bold">✓</span>
                      <span><strong>Premium Materials:</strong> Walnut wood earcups, velvet ear pads, stainless steel headband. Built to last decades</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-3 font-bold">✓</span>
                      <span><strong>Comfortable Design:</strong> Lightweight, ergonomic fit. Ideal for music production, critical listening, audiophile enjoyment</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-3 font-bold">✓</span>
                      <span><strong>Detachable Cable:</strong> Replaceable 3.5mm cable, compatible with all audio interfaces and DACs</span>
                    </li>
                  </ul>
                </div>
                
                {/* E-commerce Platform Buttons with Logos */}
                <div className="mb-4">
                  <p className="text-sm text-gray-400 mb-3">Available on:</p>
                  <div className="flex flex-wrap gap-4">
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/amazon-button.png"
                          alt="Coming Soon on Amazon"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/ebay-button.png"
                          alt="Coming Soon on eBay"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/walmart-button.png"
                          alt="Coming Soon on Walmart"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                    <button className="group cursor-not-allowed opacity-60">
                      <div className="bg-white rounded-lg overflow-hidden transition-all shadow-lg w-40 h-16">
                        <Image
                          src="/images/platforms/tiktok-shop-button.png"
                          alt="Coming Soon on TikTok Shop"
                          width={300}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-center">Coming Soon</p>
                    </button>
                  </div>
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
                  <h4 className="text-xl font-bold text-white">Studio Production</h4>
                  <p className="text-sm text-gray-300">Professional mixing & mastering</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl">
                <Image
                  src="/images/hd600-home-audiophile.png"
                  alt="HD600 Home Audiophile"
                  width={1920}
                  height={1080}
                  className="rounded-xl transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <h4 className="text-xl font-bold text-white">Home Audiophile</h4>
                  <p className="text-sm text-gray-300">Critical listening perfection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Why Peno Audio
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-6xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Physical Surround Sound</h3>
              <p className="text-gray-400 leading-relaxed">
                26 individual drivers create true 3D audio positioning through pure physics, not algorithmic simulation. Hear every detail exactly as the artist intended.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-6">🔬</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Medical-Grade Construction</h3>
              <p className="text-gray-400 leading-relaxed">
                EU Class IIA certified resin and 4th generation DLP 3D printing technology ensure perfect fit, durability, and biocompatibility for all-day comfort.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-6">🎵</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Audiophile Endgame</h3>
              <p className="text-gray-400 leading-relaxed">
                Stop the upgrade cycle. Our flagship IEMs deliver reference-grade sound quality that reveals every nuance in your music. This is your last upgrade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 mb-4">
            © 2024 Peno Audio. All rights reserved.
          </p>
          <p className="text-sm text-gray-600">
            Products available on Amazon, eBay, Walmart, and TikTok Shop
          </p>
        </div>
      </footer>
    </div>
  );
}
