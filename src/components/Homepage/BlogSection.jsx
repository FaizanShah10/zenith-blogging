import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const blogs = [
  {
    title: "PM Kisan Yojana: No 20th Installment Without Kisan ID",
    date: "June 1, 2025",
    author: "Admin",
    description:
      "The Government of India has made Kisan ID mandatory to receive benefits under the PM Kisan Samman Nidhi Yojana starting in 2025. Learn the full details here.",
    tags: "PM Kisan, Government Schemes, Agriculture",
  },
  {
    title:
      "Ayushman Bharat: Check If You Are Eligible for Free Health Insurance",
    date: "June 5, 2025",
    author: "Admin",
    description:
      "The Ayushman Bharat Yojana provides free health coverage to millions. Find out how to check your eligibility and register online.",
    tags: "Health, Government Schemes, Ayushman Bharat",
  },
  {
    title: "Pradhan Mantri Awas Yojana: Apply for a Home Loan Subsidy",
    date: "May 29, 2025",
    author: "Editor",
    description:
      "Here’s how you can apply for the Pradhan Mantri Awas Yojana and get a home loan subsidy for your dream home.",
    tags: "PMAY, Housing, Government Schemes",
  },
  {
    title: "Digital India: How It Is Transforming Rural Connectivity",
    date: "May 22, 2025",
    author: "Tech Team",
    description:
      "From high-speed internet to digital literacy programs, Digital India is revolutionizing connectivity in rural areas.",
    tags: "Technology, Rural India, Digital India",
  },
  {
    title: "Startup India: New Funding Opportunities for Entrepreneurs",
    date: "May 18, 2025",
    author: "Startup Desk",
    description:
      "Discover the latest funding schemes and tax incentives offered under Startup India to empower entrepreneurs.",
    tags: "Startup India, Business, Finance",
  },
  {
    title: "Clean India Mission: How You Can Contribute",
    date: "May 12, 2025",
    author: "Green Team",
    description:
      "Learn how Swachh Bharat Mission is changing sanitation in India and how you can play your part in keeping your surroundings clean.",
    tags: "Environment, Clean India, Swachh Bharat",
  },
  {
    title: "Make in India: Boosting Local Manufacturing",
    date: "May 7, 2025",
    author: "Industry News",
    description:
      "Find out how Make in India is boosting manufacturing and creating jobs across the country.",
    tags: "Manufacturing, Economy, Make in India",
  },
  {
    title: "National Pension Scheme: Secure Your Retirement",
    date: "May 3, 2025",
    author: "Admin",
    description:
      "The National Pension Scheme offers financial security post-retirement. Learn about benefits, tax savings, and how to enroll.",
    tags: "NPS, Finance, Retirement",
  },
  {
    title: "Skill India: Upskill for Better Job Opportunities",
    date: "April 28, 2025",
    author: "Career Team",
    description:
      "Skill India aims to empower the youth with job-ready skills. Learn how to register for the upcoming programs.",
    tags: "Skills, Employment, Government Schemes",
  },
  {
    title: "Jal Jeevan Mission: Ensuring Tap Water to Every Household",
    date: "April 20, 2025",
    author: "Editor",
    description:
      "Learn how Jal Jeevan Mission is providing clean drinking water to every household in India by 2026.",
    tags: "Water, Infrastructure, Rural Development",
  },
];

const BlogSection = () => {
  return (
    <>
    <div className="flex items-center justify-center mt-10">
      <h2 className="md:text-4xl text-2xl font-semibold uppercase tracking-tight">Featured Blogs</h2>
    </div>
     <section className="max-w-7xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
      
      {blogs.map((blog, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-transform duration-300 hover:-translate-y-1"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {blog.title}
          </h2>
          <div className="text-sm text-gray-500 mb-3">
            {blog.date} by <span className="font-medium">{blog.author}</span>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed mb-3">
            {blog.description}
          </p>
          <a
            href="#"
            className="text-blue-600 font-medium hover:underline text-sm"
          >
            Read more
          </a>
          <div className="text-xs text-gray-500 mt-3">Tags: {blog.tags}</div>
          <div className="flex items-center gap-3 mt-6">
            {[
              { Icon: FaFacebookF, hover: "hover:bg-blue-600" },
              { Icon: FaTwitter, hover: "hover:bg-sky-500" },
              { Icon: FaInstagram, hover: "hover:bg-pink-500" },
              { Icon: FaYoutube, hover: "hover:bg-red-600" },
            ].map(({ Icon, hover }, index) => (
              <div
                key={index}
                className={`w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 transition-all duration-300 cursor-pointer ${hover} hover:text-white`}
              >
                <Icon size={14} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
    </>
   
  );
};

export default BlogSection;
