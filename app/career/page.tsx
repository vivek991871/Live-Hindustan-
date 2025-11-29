"use client";

import Image from "next/image";

export default function CareerPage() {
  const leftList = [
    "The wage math: PF contributions may go up, dent take-home pay under new labour code",
    "Campus offer circuit abuzz for top engineering talent despite slower IT winds",
    "MBA Class of 2027 sees rise in recruiters and roles at IIM Ahmedabad summer placements",
    "IITs, India’s top tech schools see opportunity in Trump’s H-1B curbs",
  ];

  const middleCard = {
    title:
      "GCC sector to add 2.8-4 mn jobs by FY30 in India, raise compliance needs for operators: Report",
    desc: "TeamLease report reveals India hosts over 1,800 GCCs, employing 1.9M professionals and contributing 55% of global GCC numbers.",
    img: "YOUR_MIDDLE_IMAGE_URL",
    bottom:
      "India's festive hiring rises 17%; gig, temp roles see 25% surge this year: Report",
  };

  const rightList = [
    "XLRI students receive average stipend of Rs 1.6 lakh per month",
    "Young Indians using credit for upskilling, career growth: Survey",
    "Indian GenZ prioritising pay, flexibility, purpose over long-term jobs: Survey",
    "IIM-A achieves full summer placement for management students graduating in 2027",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-2 mb-6">
        <h1 className="text-3xl font-bold tracking-wide">FRESHERS</h1>
        <span className="text-sm text-red-600 font-semibold cursor-pointer">
          MORE FROM FRESHERS &raquo;
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Featured News */}
        <div className="col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Featured Image */}
            <Image
              src="https://img.etimg.com/thumb/width-320,height-240,imgsize-7702,,msid-125220159/jobs/fresher/xlri-students-receive-average-stipend-of-rs-1-6-lakh-per-month.jpg"
              alt="Freshers Main"
              width={500}
              height={300}
              className="rounded-lg object-cover w-full h-64"
            />

            {/* Featured Text */}
            <div className="flex flex-col justify-start">
              <h2 className="text-2xl font-semibold leading-snug">
                Nasscom Foundation, IBM to train 87,000 underserved youth with
                future-ready digital skills
              </h2>
              <p className="text-gray-600 text-sm mt-2">
                Nasscom Foundation has partnered with IBM to upskill over 87,000
                marginalised youth across India under the IBM SkillsBuild
                programme. The initiative will offer free training in AI,
                cybersecurity, cloud, data analytics, and more.
              </p>
            </div>
          </div>

          {/* Left List Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
            <div className="space-y-4">
              {leftList.map((item, index) => (
                <p
                  key={index}
                  className="border-b pb-3 cursor-pointer hover:text-blue-600"
                >
                  {item}
                </p>
              ))}
            </div>

            {/* Middle Card Section */}
            <div>
              <Image
                src={middleCard.img}
                alt="Middle"
                width={400}
                height={200}
                className="rounded-md object-cover w-full h-40 mb-3"
              />

              <h3 className="font-semibold text-lg leading-tight">
                {middleCard.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">{middleCard.desc}</p>

              <p className="mt-4 text-sm font-semibold border-t pt-3 hover:text-blue-600 cursor-pointer">
                {middleCard.bottom}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <Image
            src="https://img.etimg.com/thumb/width-200,height-150,imgsize-52598,resizemode-75,msid-125278500/jobs/fresher/gcc-sector-to-add-2-8-4-mn-jobs-by-fy30-in-india-raise-compliance-needs-for-operators-report.jpg"
            alt="Right Section"
            width={400}
            height={200}
            className="rounded-lg object-cover w-full h-48"
          />

          <div className="space-y-4">
            {rightList.map((item, index) => (
              <p
                key={index}
                className="border-b pb-3 cursor-pointer hover:text-blue-600"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Extra Attractive Section */}
      <div className="mt-10 p-6 bg-gray-100 rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold mb-3">🔥 Trending Career Insights</h2>
        <ul className="list-disc ml-5 text-gray-700 space-y-2">
          <li>Record hiring expected in AI, Cloud, and Cybersecurity roles.</li>
          <li>Top B-schools witnessing highest internship stipends ever.</li>
          <li>Freshers choosing flexible work culture over salary hikes.</li>
          <li>Startups aggressively hiring for tech and product roles.</li>
        </ul>
      </div>
    </div>
  );
}
