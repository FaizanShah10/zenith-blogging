import React from "react";


const FeaturedSection = () => {
  return (
    <section className="relative w-full">
      <div className="w-full h-[62vh] md:h-[75vh] lg:h-[84vh] overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1800&q=80"
          alt="Hero background"
          className="w-full h-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-0 top-0 h-full w-[18%] md:w-[22%] lg:w-[24%] bg-[#1f1f22] -z-10"
          style={{ transform: "translateX(-6%)" }}
        />

        <div className="absolute left-6 sm:left-[6%] md:left-[8%] lg:left-[9%] top-8 md:top-12  w-[86%] sm:w-[58%] md:w-[46%] lg:w-[40%]">
          <div className="relative">
            <div className="hidden sm:block absolute -left-6 bottom-0 h-6 w-6 bg-[#1f1f22]" />

            <article className="bg-white p-6 md:p-10 shadow-xl md:h-[60vh] rounded-md">
              <p className="text-[11px] uppercase tracking-widest text-gray-500 mb-3 mt-4">
                February 1, 2019 • Featured • 4 Comments
              </p>

              <div className="w-68 h-[3px] bg-pink-500 mb-4" />

              <h1 className="text-xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
                At daybreak of the fifteenth day of my search
              </h1>

              <p className="text-sm md:text-base text-gray-600">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veritatis error obcaecati, voluptatum ab sed in cumque. Voluptatibus accusamus cupiditate doloribus. Illo sapiente quisquam laborum tempore voluptatibus mollitia consequatur, repellat possimus.   
              </p>
            </article>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 639px) {
          /* On very small screens we want the card centered and overlapping slightly */
          .absolute.left-6 {
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: calc(100% - 2rem) !important;
            top: 12% !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturedSection;
