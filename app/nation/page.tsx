"use client";

import Image from "next/image";

export default function NationPage() {
  const news = [
    {
      title: "Pakistan vs Sri Lanka T20 Tri-Nation Series Final Live Streaming",
      description:
        "PAK vs SL Live Streaming: Here are the details for the live streaming and telecast...",
      image: "/nation/1.jpg", // ← Put your image here
      publisher: "Hindustan Times",
      time: "5 hours ago",
    },
    {
      title:
        "Gameday Central: Florida State Seminoles vs Florida Gators – Previews, predictions",
      description: "Match preview and predictions for a thrilling American football clash.",
      image: "/nation/2.jpg",
      publisher: "SB Nation",
      time: "4 hours ago",
    },
    {
      title:
        "Delegates from 13 nations attend Meghalaya’s Northeast India Organic Week",
      description: "Important cultural & agricultural event held in Meghalaya.",
      image: "/nation/3.jpg",
      publisher: "Hindustan Times",
      time: "3 hours ago",
    },
    {
      title:
        "National Jamboree: President says spirit of cooperation essential",
      description:
        "President highlights importance of cooperation in national progress.",
      image: "/nation/4.jpg",
      publisher: "Hindustan Times",
      time: "14 hours ago",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Top Stories</h1>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((item, index) => (
          <div
            key={index}
            className="bg-white border rounded-xl shadow-sm hover:shadow-md transition p-3"
          >
            {/* Image */}
            <div className="w-full h-48 relative rounded-lg overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="mt-3">
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <p className="text-gray-600 text-sm mt-1">{item.description}</p>

              <div className="text-xs text-gray-500 mt-2">
                {item.publisher} • {item.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
