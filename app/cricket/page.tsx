"use client";

import Image from "next/image";
import Link from "next/link";

export default function CricketPage() {
  const topNews = {
    title:
      "हरभजन सिंह ने टीम इंडिया के गेम प्लान को किया एक्सपोज, गौतम गंभीर के इस चहेते पर भी उठाए सवाल",
    image:
      "https://images.news18.com/ibnkhabar/uploads/2025/11/IND-vs-SA-10-2025-11-9aac44826bc07a2b515c14a42dbb1798-3x2.jpg?impolicy=website&width=540&height=360", // replace
  };

  const sideNews = [
    "हार्दिक पंड्या को मिला रिटर्न टू प्ले का क्लीनचैक्स, जानें कब होगी मैदान पर वापसी",
    "रोहित शर्मा के निशाने पर 5 बड़े रिकॉर्ड…वनडे में 'सिक्सर किंग' बनने का मौका, तोड़ सकते हैं अफरीदी का विश्व कीर्तिमान",
    "5 महीने में 22वीं सेंचुरी…विराट कोहली का रिकॉर्ड दक्षिण अफ्रीका के खिलाफ है दमदार, वनडे सीरीज में चमक सकते हैं",
    "बाबर-रोहित की भिड़ंत ओडिशा में होने है 6 नम्बर, 2027 वर्ल्ड कप के लिए पकड़ी होगी दौड़वाली",
    "‘भाई रनडा मार दिया’, विराट कोहली का शॉट देखकर हक्के-बक्के रह गए ऋषभ पंत, साउथ अफ्रीका की धोनी की फुल तैयारी",
  ];

  const rankings = [
    { rank: 1, team: "भारत", points: 13889, rating: 267 },
    { rank: 2, team: "इंग्लैंड", points: 10117, rating: 259 },
    { rank: 3, team: "न्यूज़ीलैंड", points: 11794, rating: 256 },
    { rank: 4, team: "पाकिस्तान", points: 12719, rating: 254 },
    { rank: 5, team: "दक्षिण अफ्रीका", points: 8080, rating: 253 },
  ];

  const offField = [
    {
      text: "धोनी ने डिनर के बाद अपनी जान से प्यारी चीज कर दी विराट कोहली के हवाले",
      img: "https://images.news18.com/ibnkhabar/uploads/2025/11/Virat-Kohli-Riding-MS-Dhoni-Bike-2025-11-34e716e516a3ae82efc1d72d34d881f2-3x2.jpg?impolicy=website&width=110&height=73",
    },
    {
      text: "गंभीर को कोचिंग छोड़ने कहा गया, घर में नहीं जीत सकते, वर्ल्ड कप भूल जाओ",
      img: "https://placehhttps://images.news18.com/ibnkhabar/uploads/2025/11/coach-gautam-gambhir-2025-11-1d43918fc043074cf9852990bf512f5e-3x2.jpg?impolicy=website&width=110&height=73old.co/200x120/png?text=Gambhir",
    },
    {
      text: "‘अजनबी’ एक्सरस से पहली नजर में प्यार, फिर बोले पापा, संजू ने बे से तल अर्स",
      img: "https://images.news18.com/ibnkhabar/uploads/2025/11/harbhajan-singh-3-2025-11-f55211401a063a0c753f811cf1a8b505-3x2.jpg?impolicy=website&width=110&height=73",
    },
  ];

  const galleryNews = {
    img: "https://images.news18.com/ibnkhabar/uploads/2025/11/rohit-sharma-66-2025-11-db878145e6cdc2ec114f6923bdabff9d-3x2.jpg?impolicy=website&width=444&height=296",
    title:
      "रोहित शर्मा के निशाने पर 5 बड़े रिकॉर्ड…वनडे में 'सिक्सर किंग' बनने का मौका",
  };

  return (
    <div className="w-full px-6 py-8">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6">Cricket News</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Main Image */}
        <div className="lg:col-span-2">
          <Image
            src={topNews.image}
            alt="Top News"
            width={900}
            height={500}
            className="rounded-md object-cover w-full"
          />
          <h2 className="text-xl font-semibold mt-4">{topNews.title}</h2>
        </div>

        {/* Right Side News */}
        <div className="space-y-4">
          {sideNews.map((item, i) => (
            <p key={i} className="text-sm leading-5 cursor-pointer hover:text-red-600">
              {item}
            </p>
          ))}

          {/* Rankings */}
          <table className="w-full mt-3 text-sm border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 border">रैंक</th>
                <th className="p-2 border">टीम</th>
                <th className="p-2 border">पॉइंट</th>
                <th className="p-2 border">रेटिंग</th>
              </tr>
            </thead>
            <tbody>
              {rankings.map((r) => (
                <tr key={r.rank}>
                  <td className="p-2 border">{r.rank}</td>
                  <td className="p-2 border">{r.team}</td>
                  <td className="p-2 border">{r.points}</td>
                  <td className="p-2 border">{r.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Off The Field & Photo Gallery Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
        {/* Off the Field */}
        <div>
          <h2 className="text-2xl font-bold mb-4">ऑफ द फील्ड</h2>

          <div className="space-y-6">
            {offField.map((item, i) => (
              <div key={i} className="flex space-x-4">
                <Image
                  src={item.img}
                  alt="Off Field"
                  width={150}
                  height={100}
                  className="rounded-md object-cover"
                />
                <p className="font-medium hover:text-red-600 cursor-pointer">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Gallery */}
        <div>
          <h2 className="text-2xl font-bold mb-4">फोटो गैलरी</h2>

          <Image
            src={galleryNews.img}
            alt="Gallery"
            width={800}
            height={500}
            className="rounded-md w-full object-cover"
          />

          <p className="text-lg font-semibold mt-3">{galleryNews.title}</p>
        </div>
      </div>
    </div>
  );
}
