import Link from "next/link";

export default function About() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <div className="w-full max-w-7xl px-4 md:px-6 lg:px-8 mx-auto">
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-10 items-center">
            <div className="flex flex-col gap-6 lg:items-start items-center text-center lg:text-left">
              <h2 className="text-gray-900 text-3xl sm:text-4xl font-bold leading-snug">
                Building Stronger Communities through Collaboration and Empowerment
              </h2>
              <p className="text-gray-500 text-base leading-relaxed">
                Through collaboration, diverse perspectives and strengths are leveraged to create
                inclusive environments where everyone has the opportunity to thrive. This approach
                not only fosters personal growth and achievement but also strengthens the fabric of
                society.
              </p>
              <Link href="/product">
                <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-800 transition-all duration-300 rounded-lg text-white text-sm font-medium shadow">
                  View Products
                </button>
              </Link>
            </div>
            <img
              src="/about-cart.jpg"
              className="w-full max-w-md mx-auto lg:mx-0 rounded-3xl object-cover h-72 sm:h-80 lg:h-auto"
              width={500}
              alt="About Us"
            />
          </div>
        </div>
      </section>

      <div className="bg-gray-200 dark:bg-gray-900 w-full px-4 sm:px-8 py-10 sm:py-16">
        <p className="text-base sm:text-lg text-center font-medium mb-8 dark:text-gray-100">
          Hover through the cards to see the magic ✨
        </p>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {[
            {
              img: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/f014625e-1a1d-4944-8395-46a07841a794/JORDAN+SPIZIKE+LOW.png",
              name: "Jordan Spizike Low",
              type: "Men's Shoes",
              price: "$160",
            },
            {
              img: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/362cced6-125a-4354-a6e0-f56e747ce4d6/AIR+JORDAN+6+RETRO.png",
              name: "Air Jordan 6 Retro",
              type: "Men's Shoes",
              price: "$200",
            },
            {
              img: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/77c98012-1e1a-4d57-8a69-162af8874e58/JORDAN+MVP.png",
              name: "Jumpman MVP",
              type: "Men's Shoes",
              price: "$165",
            },
          ].map((shoe) => (
            <div key={shoe.name} className="relative group bg-gray-200 h-[380px] shadow-lg rounded-2xl overflow-hidden">
              <img
                className="w-full h-full group-hover:h-56 object-cover rounded-2xl transition-all delay-100 duration-300 ease-in-out"
                src={shoe.img}
                alt={shoe.name}
              />
              <div className="bg-gray-100 dark:bg-gray-700 w-full h-40 absolute left-0 bottom-0 -mb-44 group-hover:mb-0 rounded-b-2xl transition-all delay-100 duration-300 ease-in-out">
                <div className="p-5">
                  <div className="capitalize flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-red-600 text-base font-bold">{shoe.name}</h2>
                      <p className="text-sm dark:text-gray-100">{shoe.type}</p>
                    </div>
                    <p className="text-2xl font-bold dark:text-gray-100">{shoe.price}</p>
                  </div>
                  <div className="mt-4">
                    <Link href="/product">
                      <button className="bg-red-600 text-white font-medium py-2 px-4 rounded-xl hover:bg-red-700 transition text-sm">
                        View Product
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}