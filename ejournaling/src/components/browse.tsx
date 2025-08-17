"use client";
import { useState } from "react";
import Image from "next/image";

import { FaDownload } from "react-icons/fa6";
import { CiHeart } from "react-icons/ci";
import { FaHeart, FaStar } from "react-icons/fa";

export default function Browse() {
  const categories = [
    "All",
    "Careers",
    "Appearance",
    "Relationship",
    "Nutrition",
    "Fitness",
    "Others",
  ] as const;
  type Category = (typeof categories)[number];
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  // Store favorite templates
  const [favorites, setFavorites] = useState<
    { src: string; title: string }[]
  >([]);

  // Store search input
  const [searchTerm, setSearchTerm] = useState("");

  const templates: Record<Category, { src: string; title: string }[]> = {
    All: [
      { src: "/Template.jpg", title: "Resume Template" },
      { src: "/Template.jpg", title: "Style Guide" },
      { src: "/Template.jpg", title: "Date Planner" },
      { src: "/Template.jpg", title: "Meal Plan" },
      { src: "/Template.jpg", title: "Workout Chart" },
      { src: "/Template.jpg", title: "Misc Template" },
      { src: "/Template.jpg", title: "Healthy Lifestyle" },
    ],
    Careers: [{ src: "/Template.jpg", title: "Resume Template" }],
    Appearance: [{ src: "/Template.jpg", title: "Style Guide" }],
    Relationship: [{ src: "/Template.jpg", title: "Date Planner" }],
    Nutrition: [{ src: "/Template.jpg", title: "Meal Plan" }],
    Fitness: [{ src: "/Template.jpg", title: "Workout Chart" }],
    Others: [{ src: "/Template.jpg", title: "Misc Template" }],
  };

  // Toggle favorite
  const toggleFavorite = (template: { src: string; title: string }) => {
    setFavorites((prev) => {
      const isFav = prev.some((fav) => fav.title === template.title);
      if (isFav) {
        // remove from favorites
        return prev.filter((fav) => fav.title !== template.title);
      } else {
        // add to favorites
        return [...prev, template];
      }
    });
  };

  // Filter templates by category & search term
  const filteredTemplates = templates[selectedCategory].filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <p className="mt-8 text-center p-4 bg-[#F2EFE0] text-black w-fit mx-auto rounded-lg">
        Browse Templates
      </p>
      <div className="h-[80vh] overflow-y-auto flex bg-[#F2EFE0] mt-8 text-black mx-24 rounded-xl">
        {/* Sidebar Categories */}
        <div className="flex flex-col w-[18vw] rounded-lg text-xl">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex-1 px-2 py-2 transition-colors duration-200 cursor-pointer ${
                selectedCategory === category
                  ? "bg-[#6B654E] text-white"
                  : "bg-[#DDD8C4] hover:bg-[#BFB89F]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Template Grid */}
        <div className="h-[80vh] overflow-y-auto flex-1">
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} // update state
            className="m-8 p-3 bg-[#AAA38E] rounded-xl w-[60%] focus:outline-none placeholder-black"
          />

          <div className="grid grid-cols-4 gap-6 px-8 pb-8">
            {filteredTemplates.length > 0 ? (
              filteredTemplates.map((item, index) => {
                const isFavorite = favorites.some(
                  (fav) => fav.title === item.title
                );

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center relative group"
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      width={200}
                      height={200}
                      className="rounded-lg"
                    />
                    <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:cursor-pointer">
                      <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-200 hover:cursor-pointer">
                        <FaDownload />
                      </button>
                      <button
                        onClick={() => toggleFavorite(item)}
                        className="p-2 bg-white rounded-full shadow-md hover:bg-gray-200 hover:cursor-pointer"
                      >
                        {isFavorite ? (
                          <FaHeart className="text-red-500" />
                        ) : (
                          <CiHeart />
                        )}
                      </button>
                      <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-full shadow-md hover:cursor-pointer">
                        <p>3.9</p>
                        <FaStar />
                      </div>
                    </div>

                    <p className="mt-2">{item.title}</p>
                  </div>
                );
              })
            ) : (
              <p className="col-span-4 text-center text-gray-600">
                No templates found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
