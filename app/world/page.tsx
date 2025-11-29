"use client";

import Image from "next/image";

export default function WorldPage() {
  const news = [
    {
      id: 1,
      title: "Fall of Zelensky's top aide – reboot for Kyiv or costly shake-up?",
      desc: "A widening corruption scandal forced Ukraine's second most powerful person, Andriy Yermak, to resign.",
      time: "4 hrs ago",
      category: "Europe",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
      large: true,
    },
    {
      id: 2,
      title: "Russian strikes cause power outages for more than 600,000 in Ukraine",
      desc: "The overnight attack kills at least three and injures dozens more.",
      time: "3 hrs ago",
      category: "Europe",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
      side: true,
    },
    {
      id: 3,
      title: "US halts all asylum claim decisions after National Guard shooting",
      desc: "The directive comes hours after Donald Trump said the US will pause migration.",
      time: "4 hrs ago",
      category: "US",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
    },
    {
      id: 4,
      title: "We searched for a true Christmas market – and may have found one",
      desc: "We visited festive markets in the UK and Germany to check which is closest to the real deal.",
      time: "15 hrs ago",
      category: "Europe",
      image: "https://images.unsplash.com/photo-1548094990-c16ca90f1fef",
    },
    {
      id: 5,
      title: "Australian prime minister becomes first to wed in office",
      desc: "Anthony Albanese weds Jodie Haydon after getting engaged last year.",
      time: "4 hrs ago",
      category: "Australia",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91",
    },
    {
      id: 6,
      title: "Nigeria blames jihadist groups for wave of kidnappings",
      desc: "Analysts instead blame criminal gangs for over 250 kidnapped schoolchildren last week.",
      time: "6 hrs ago",
      category: "Africa",
      image: "https://images.unsplash.com/photo-1500336624523-d727130c3328",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-6">

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT BIG STORY */}
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-bold mb-2">{news[0].title}</h2>
          <p className="text-gray-600 mb-3">{news[0].desc}</p>

          <p className="text-sm text-gray-500">
            {news[0].time} • {news[0].category}
          </p>

          <div className="relative w-full h-80 mt-4 rounded-lg overflow-hidden">
            <Image
              src={news[0].image}
              alt={news[0].title}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* RIGHT STORY */}
        <div className="border-t lg:border-none pt-4 lg:pt-0">
          <div className="relative w-full h-56 rounded-lg overflow-hidden mb-3">
            <Image
              src={news[1].image}
              alt={news[1].title}
              fill
              className="object-cover"
            />
          </div>

          <h3 className="font-bold text-xl">{news[1].title}</h3>
          <p className="text-gray-600 mt-1">{news[1].desc}</p>

          <p className="text-sm text-gray-500 mt-2">
            {news[1].time} • {news[1].category}
          </p>
        </div>
      </div>

      {/* BOTTOM GRID */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {news.slice(2).map((item) => (
          <div key={item.id}>
            <div className="relative w-full h-48 rounded-lg overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            <h3 className="font-bold text-lg mt-2">{item.title}</h3>

            <p className="text-gray-600 text-sm mt-1">{item.desc}</p>

            <p className="text-sm text-gray-500 mt-2">
              {item.time} • {item.category}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}
