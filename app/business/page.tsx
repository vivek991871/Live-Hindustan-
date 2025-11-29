"use client";

import Image from "next/image";

export default function BusinessPage() {
  const articles = [
    {
      title:
        "मार्केट लेंस: बजाज-ऑटो, 360 वन समेत 5 स्टॉक्स ने दिखाया मजबूत टेक्निकल ब्रेकआउट",
      desc: "इन स्टॉक्स ने टेक इंडिकेटर के ऊपर ट्रेड करते हुए मार्केट में तेजी का संकेत दिया है।",
      img: "https://bsmedia.business-standard.com/_media/bs/img/hp/home-page/2025-11/28/10800/full/1764315508-3412.jpg?im=FeatureCrop,size=(105,59)",
      tag1: "Bajaj Auto Ltd",
      tag2: "360 ONE WAM Ltd",
      percent1: "0.35%",
      percent2: "1.30%",
    },
    {
      title: "2025 के सबसे खराब परफॉर्मर्स: जानें कैसे IT, रियल्टी और मीडिया सेक्टर फिसले",
      desc: "निफ्टी के कई सेक्टरों ने उम्मीद से खराब प्रदर्शन किया, निवेशकों को हुआ नुकसान।",
      img: "https://bsmedia.business-standard.com/_media/bs/img/hp/home-page/2025-11/28/10800/full/1754103450-2333.jpg?im=FitAndFill=(105,59)",
      time: "3 min read",
    },
    {
      title:
        "GAIL में 7% की भारी गिरावट: गैस ट्रांसमिशन स्टॉक प्रेशर में, क्यों हुआ इतना वॉल्यूम?",
      desc: "कंपनी के स्टॉक में भारी गिरावट देखने को मिली, ब्रोकरेज हाउस ने किया डाउनग्रेड।",
      img: "https://bsmedia.business-standard.com/_media/bs/img/hp/home-page/2025-11/28/10800/full/1758043905-8628.jpg?im=FitAndFill=(105,59)",
      tag1: "GAIL India Ltd",
      percent1: "-4.19%",
    },
    {
      title:
        "ICICI PRU AMC ने DRHP फाइल किया: IPO से पहले 'एम्प्लॉयी एट्रिशन' बड़ा खतरा",
      desc: "कंपनी ने कहा कि कर्मचारी टर्नओवर से ऑपरेशंस प्रभावित हो सकते हैं।",
      img: "https://bsmedia.business-standard.com/_media/bs/img/hp/home-page/2025-11/28/10800/full/1679906879-6815.jpg?im=FitAndFill=(105,59)",
      time: "5 min read",
    },
  ];

  const rightSideNews = [
    {
      title:
        "टाटा मोटर्स 3 दिनों में 13% उछला, TMPV ने स्प्लिट के बाद किया शानदार प्रदर्शन",
      img: "https://bsmedia.business-standard.com/_media/bs/img/hp/home-page/2025-11/28/10800/full/bull-run-market-rally-1760685060-21742620.jpg?im=FeatureCrop,size=(105,59)",
      tag: "Tata Motors Ltd",
      percent: "2.44%",
    },
    {
      title:
        "अदाणी एंटरप्राइज़ेज 4% चढ़ा: आखिर निवेशकों की दिलचस्पी क्यों बढ़ी?",
      img: "https://bsmedia.business-standard.com/_media/bs/img/hp/home-page/2025-11/28/10800/full/1763142178-4141.jpg?im=FitAndFill=(105,59)",
      tag: "Adani Enterprises Ltd",
      percent: "1.38%",
    },
    {
      title:
        "Tanfac Industries में 7% उछाल: कृष्णा ऑर्गेनिक के साथ डील के बाद बढ़ा भरोसा",
      img: "https://bsmedia.business-standard.com/_media/bs/img/hp/home-page/2025-11/28/10800/full/1738082635-9045.jpg?im=FitAndFill=(105,59)",
      tag: "Tanfac Industries Ltd",
      percent: "4.19%",
    },
    {
      title:
        "Rico Auto में 13% की तेजी: ऑटो पार्ट्स वॉल्यूम बढ़ा, निवेशक हुए खुश",
      img: "https://bsmedia.business-standard.com/_media/bs/img/hp/home-page/2025-11/28/10800/full/1679906879-6815.jpg?im=FitAndFill=(105,59)",
      tag: "Rico Auto Industries Ltd",
      percent: "14.08%",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Title */}
      <h1 className="text-3xl font-semibold mb-4 border-b pb-2">मार्केट्स</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Section */}
        <div className="col-span-2 space-y-6">
          {articles.map((a, i) => (
            <div key={i} className="flex gap-4 border-b pb-4">
              <Image
                src={a.img}
                alt={a.title}
                width={150}
                height={100}
                className="rounded-md object-cover"
              />
              <div>
                <h2 className="font-semibold text-lg leading-snug">{a.title}</h2>
                <p className="text-sm text-gray-600 mt-1">{a.desc}</p>

                {/* Tags */}
                <div className="flex gap-3 text-xs mt-2">
                  {a.tag1 && (
                    <span className="bg-gray-100 px-2 py-1 rounded-md">
                      {a.tag1} {a.percent1}
                    </span>
                  )}
                  {a.tag2 && (
                    <span className="bg-gray-100 px-2 py-1 rounded-md">
                      {a.tag2} {a.percent2}
                    </span>
                  )}
                </div>

                {a.time && (
                  <p className="text-xs text-gray-500 mt-1">{a.time}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right Section */}
        <div className="space-y-6">
          {rightSideNews.map((r, i) => (
            <div key={i} className="flex gap-4 border-b pb-4">
              <Image
                src={r.img}
                alt={r.title}
                width={150}
                height={100}
                className="rounded-md object-cover"
              />
              <div>
                <h2 className="text-base font-semibold leading-snug">
                  {r.title}
                </h2>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded-md inline-block mt-2">
                  {r.tag} {r.percent}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Extra Attractive Content */}
      <div className="mt-10 p-6 bg-gray-100 rounded-xl">
        <h2 className="text-2xl font-bold mb-2">🔥 आज के टॉप मार्केट हाईलाइट्स</h2>
        <ul className="list-disc list-inside text-gray-700 mt-2 space-y-2">
          <li>निफ्टी और सेंसेक्स में हल्की गिरावट, वहीं मिडकैप स्टॉक्स में उछाल।</li>
          <li>ऑटो और रियल्टी सेक्टर ने दिनभर मार्केट में मजबूती दिखाई।</li>
          <li>ग्लोबल मार्केट में मंदी का असर भारतीय मार्केट पर भी दिखा।</li>
          <li>निवेशकों के लिए IT और PSU बैंकों के शेयर आकर्षक स्तर पर।</li>
        </ul>
      </div>
    </div>
  );
}
