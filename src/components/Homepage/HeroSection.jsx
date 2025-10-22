import React from "react";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    img: "https://plus.unsplash.com/premium_photo-1682434403587-1313db01ed02?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxvZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=1200",
    author: "Zafor Iqbal",
    date: "17 Jan, 2023",
    title: "Juneteenth celebrates just one of the United States’ 20 emancipation days —",
    tags: ["News", "Recruitment", "Badge"],
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1657639028182-24e11504c7c1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmxvZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=1200",
    author: "Zafor Iqbal",
    date: "17 Jan, 2023",
    title: "10 Seconds That Ended My 20 Year Marriage",
    tags: ["Life", "Marriage"],
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxvZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=1200",
    author: "Zafor Iqbal",
    date: "17 Jan, 2023",
    title: "If You Want to Be a Creator, Delete All (But Two) Social Media Platforms",
    tags: ["Social Media", "Productivity"],
  },
  {
    id: 4,
    img: "https://plus.unsplash.com/premium_photo-1661265944044-bc7248ae54f9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmxvZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=1200",
    author: "Zafor Iqbal",
    date: "17 Jan, 2023",
    title: "12 mistakes junior designers need to avoid for a better career in UX",
    tags: ["Design", "Career"],
  },
];

const HeroSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid md:grid-cols-3 gap-10">
      {/* Left Big Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="relative col-span-2 rounded-2xl overflow-hidden shadow-md group"
      >
        <img
          src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YmxvZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=1200"
          alt="Featured Post"
          className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-10 left-10 text-white max-w-xl">
          <p className="text-sm mb-2">
            <span className="font-semibold">Zafor Iqbal</span> • 17 Jan, 2023
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-3 leading-tight">
            Top 17 Job Portal, Hiring & Recruitment Software
          </h2>
          <p className="text-gray-200 mb-4 text-sm leading-relaxed">
            Cras sed pharetra lorem. Sed tempor a purus eget laoreet. Fusce nec tincidunt ante,
            sit amet vestibulum enim. Aliquam at maximus lectus. Sed fermentum...
          </p>
          <div className="flex flex-wrap gap-2">
            {["Job Portal", "Recruitment"].map((tag, i) => (
              <span
                key={i}
                className="bg-white/20 px-3 py-1 text-xs rounded-full backdrop-blur-sm hover:bg-white/40 transition"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right Small Cards */}
      <div className="flex flex-col gap-6">
  {blogs.map((blog) => (
    <motion.div
      key={blog.id}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="flex gap-4 items-start border-b border-gray-200 pb-4 group cursor-pointer"
    >
      {/* Thumbnail: fixed width + fixed aspect ratio for consistent sizing */}
      <div className="w-28 md:w-30 lg:w-32  aspect-[4/3] overflow-hidden rounded-md flex-shrink-0">
        <img
          src={blog.img}
          alt={blog.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col justify-between">
        <p className="text-xs text-gray-500">
          <span className="font-semibold text-gray-800">{blog.author}</span> • {blog.date}
        </p>

        <h3 className="text-base font-semibold text-gray-900 group-hover:text-pink-600 transition">
          {blog.title}
        </h3>

        <div className="flex flex-wrap gap-2 mt-1">
          {blog.tags.map((tag, i) => (
            <span
              key={i}
              className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded hover:bg-pink-100 hover:text-pink-600 transition"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  ))}
</div>

    </section>
  );
};

export default HeroSection;
