// ============================================================
// src/app/page.tsx
// ============================================================

import Link from "next/link";

export default function Home(): React.ReactElement {
  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-10 py-10 md:py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="flex-1 text-center md:text-left">
            <p className="text-xl sm:text-2xl flex items-center justify-center md:justify-start gap-2">
              <img src="/grip.png" width={28} alt="grip" />
              Best Gadget &amp; Fashion
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mt-3 leading-tight">
              30% Off{" "}
              <span className="text-orange-400">Summer Sale</span>
            </h1>
            <h2 className="text-2xl sm:text-4xl font-bold mt-2">Promo Code</h2>
          </div>
          <div className="flex-1 text-center md:text-left max-w-sm w-full">
            <p className="text-base sm:text-lg text-gray-600">
              This year, our new summer collection will shelter you from the harsh elements
              of a world that inspires you to be your best self.
            </p>
            <Link href="/product">
              <button className="cursor-pointer px-6 py-3 mt-5 bg-red-400 hover:bg-red-500 active:bg-red-600 rounded-xl text-white font-semibold transition w-full sm:w-auto">
                Shop Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="px-4 sm:px-6 lg:px-10 pb-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

          {/* Sequoia card */}
          <div className="flex-1 bg-[#fdf5ed] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="flex-1">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Sequoia Inspiring <br className="hidden sm:block" /> Musico.
                </h2>
                <div className="flex items-start gap-3 mt-5">
                  <span className="text-2xl font-bold border-2 rounded-full px-3 py-2 shrink-0">01</span>
                  <div className="mt-1">
                    <p className="text-lg font-semibold leading-snug">Clear Sounds</p>
                    <p className="text-sm text-gray-600">
                      Making your dream music come true — stay with Sequoia Sounds!
                    </p>
                  </div>
                </div>
                <Link href="/product">
                  <div className="flex items-center w-fit mt-8 bg-lime-300 hover:bg-lime-400 px-4 py-2 rounded-3xl font-semibold cursor-pointer transition gap-2">
                    <span>View All Products</span>
                    <img src="/right-up.png" width={26} className="border rounded-full p-0.5" alt="arrow" />
                  </div>
                </Link>
                <div className="flex items-center gap-3 mt-8">
                  <p className="text-sm font-medium">Follow Us:</p>
                  {["fa-twitter","fa-instagram","fa-linkedin-square"].map((icon) => (
                    <span key={icon} className="border-2 p-1.5 rounded-full bg-white cursor-pointer hover:bg-gray-100 transition">
                      <i className={`fa ${icon}`} />
                    </span>
                  ))}
                  <span className="border-2 p-1.5 rounded-full bg-white cursor-pointer hover:bg-gray-100 transition">&#x266B;</span>
                </div>
              </div>
              <div className="shrink-0">
                <img src="/headset.png" width={220} alt="headset" className="mx-auto" />
              </div>
            </div>
          </div>

          {/* VR card */}
          <div className="w-full lg:w-64 bg-gray-300 rounded-2xl overflow-hidden">
            <img src="/VR.jpg" className="w-full h-48 object-cover" alt="VR Headphone" />
            <div className="p-4 flex flex-col items-center text-center gap-1">
              <span className="text-2xl">𝓛𝓲𝓰𝓱𝓽 𝓖𝓻𝓪𝔂 𝓢𝓾𝓻𝓯𝓪𝓬𝓮</span>
              <span className="text-xl">𝓗𝓮𝓪𝓭𝓟𝓱𝓸𝓷𝓮</span>
              <span className="text-base font-semibold">𝙱𝚘𝚘𝚜𝚝𝚎𝚍 𝚠𝚒𝚝𝚑 𝙶𝚕𝚊𝚜𝚜</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
