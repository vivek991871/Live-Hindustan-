"use client";

import Image from "next/image";
import Link from "next/link";

export default function LiveScorePage() {
  // -------------------------------
  // लाइव मैच लिस्ट (यहाँ लाइव स्कोर दिखाई देगा)
  // -------------------------------
  const liveMatches = [
    {
      series: "THE ASHES, 2025-26",
      match: "2-day Warm-up Match • Canberra, Manuka Oval",
      team1: {
        flag: "https://static.cricbuzz.com/a/img/v1/25x18/i1/c172330/prime-ministers-xi.jpg",
        name: "Prime Ministers XI",
        score: "308-8 d",
      },
      team2: {
        flag: "https://static.cricbuzz.com/a/img/v1/25x18/i1/c788710/england-xi.jpg",
        name: "England XI",
        score: "30-0",
      },
      status: "Day 1: Stumps - England XI trail by 278 runs",
    },
    {
      series: "IRELAND TOUR OF BANGLADESH, 2025",
      match:
        "2nd T20I • Chattogram, Bir Sreshtho Lieutenant Matiur Rahman Stadium",
      team1: {
        flag: "https://www.cricbuzz.com/live-cricket-scores/135063/ire-vs-ban-2nd-t20i-ireland-tour-of-bangladesh-2025",
        name: "Ireland",
        score: "170-6 (20)",
      },
      team2: {
        flag: "https://static.cricbuzz.com/a/img/v1/25x18/i1/c776210/bangladesh.jpg",
        name: "Bangladesh",
        score: "153-5 (17.5)",
      },
      status: "Bangladesh need 18 runs in 13 balls",
    },
    {
      series: "PAKISTAN T20I TRI-SERIES 2025",
      match: "Final • Rawalpindi, Rawalpindi Cricket Stadium",
      team1: {
        flag: "https://static.cricbuzz.com/a/img/v1/25x18/i1/c776254/sri-lanka.jpg",
        name: "Sri Lanka",
        score: "114 (19.1)",
      },
      team2: {
        flag: "https://static.cricbuzz.com/a/img/v1/25x18/i1/c776308/pakistan.jpg",
        name: "Pakistan",
        score: "80-2 (12.4)",
      },
      status: "Pakistan need 35 runs in 44 balls",
    },
  ];

  // -----------------------------------
  // फीचर्ड वीडियो सेक्शन (दाईं ओर)
  // -----------------------------------
  const featuredVideos = [
    {
      img: "https://static.cricbuzz.com/a/img/v1/i1/c788728/rohit-kohlis-experience-fuels-team-confidence-kl-rahul.jpg?d=high&p=det",
      title:
        "Rohit & Kohli’s experience fuels team confidence: KL Rahul",
      duration: "7:47",
    },
    {
      img: "https://static.cricbuzz.com/a/img/v1/i1/c788672/india-vs-south-africa-odi-series-preview.jpg?d=high&p=det",
      title: "India vs South Africa, ODI series, Preview",
      duration: "4:41",
    },
    {
      img: "https://static.cricbuzz.com/a/img/v1/i1/c788588/long-way-away-but-rohit-kohli-can-play-2027-world-cup-morkel.jpg?d=high&p=det",
      title: "Rohit & Kohli can… press conference",
      duration: "4:51",
    },
  ];

  return (
    <div className="w-full px-6 py-6">
      {/* -----------------------------------------
          Main Heading (यह ऊपर बड़ा हेडिंग दिखाता है)
      ------------------------------------------ */}
      <h1 className="text-3xl font-bold mb-6">Live Cricket Score</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* -----------------------------------------
            LEFT SIDE — Live Matches List
        ------------------------------------------ */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="flex gap-6 text-lg font-semibold border-b pb-2">
            <span className="text-green-600 border-b-2 border-green-600 pb-1 cursor-pointer">
              Live
            </span>
            <span className="cursor-pointer">Recent</span>
            <span className="cursor-pointer">Upcoming</span>
          </div>

          {/* Category Buttons */}
          <div className="flex flex-wrap gap-3 mt-4">
            <button className="bg-gray-200 px-4 py-1 rounded-full">All</button>
            <button className="bg-gray-200 px-4 py-1 rounded-full">
              International
            </button>
            <button className="bg-gray-200 px-4 py-1 rounded-full">
              League
            </button>
            <button className="bg-gray-200 px-4 py-1 rounded-full">
              Domestic
            </button>
            <button className="bg-gray-200 px-4 py-1 rounded-full">
              Women
            </button>
          </div>

          {/* Live Matches */}
          {liveMatches.map((match, index) => (
            <div key={index} className="border rounded-md p-4 bg-gray-100">
              <div className="font-bold text-gray-700">{match.series}</div>
              <div className="text-sm text-gray-600">{match.match}</div>

              <div className="mt-3 flex flex-col gap-2">
                {/* Team 1 */}
                <div className="flex items-center gap-3">
                  <Image
                    src={match.team1.flag}
                    width={28}
                    height={20}
                    alt="flag"
                  />
                  <span className="font-medium">{match.team1.name}</span>
                  <span className="ml-auto font-bold">{match.team1.score}</span>
                </div>

                {/* Team 2 */}
                <div className="flex items-center gap-3">
                  <Image
                    src={match.team2.flag}
                    width={28}
                    height={20}
                    alt="flag"
                  />
                  <span className="font-medium">{match.team2.name}</span>
                  <span className="ml-auto font-bold">{match.team2.score}</span>
                </div>
              </div>

              <p className="text-red-600 font-semibold mt-2">{match.status}</p>

              {/* Links */}
              <div className="flex gap-4 mt-3 text-blue-600 text-sm cursor-pointer">
                <span>Live Score</span>
                <span>Scorecard</span>
                <span>Full Commentary</span>
                <span>News</span>
              </div>
            </div>
          ))}
        </div>

        {/* -----------------------------------------
            RIGHT SIDE — Featured Videos Section
        ------------------------------------------ */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold">FEATURED VIDEOS</h2>

          {featuredVideos.map((video, i) => (
            <div
              key={i}
              className="rounded-md shadow-md overflow-hidden cursor-pointer"
            >
              <div className="relative">
                <Image
                  src={video.img}
                  width={400}
                  height={250}
                  alt="video img"
                  className="object-cover"
                />
                <span className="absolute bottom-2 right-2 bg-black text-white px-2 py-1 text-xs rounded">
                  {video.duration}
                </span>
              </div>

              <div className="p-3 font-medium">{video.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
