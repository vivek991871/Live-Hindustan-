"use client";

import Image from "next/image";

export default function EntertainmentPage() {
  return (
    <div className="max-w-5xl mx-auto p-4">

      {/* PAGE TITLE */}
      <h1 className="text-3xl font-bold mb-6">Entertainment News</h1>

      {/* GOOGLE-STYLE LIST */}
      <div className="space-y-10">

        {/* RESULT 1 */}
        <div className="border-b pb-6">
          <p className="text-sm text-gray-500">indianexpress.com › section › entertainment</p>

          <h2 className="text-xl text-blue-700 font-semibold hover:underline cursor-pointer">
            Entertainment News: Latest Bollywood & Hollywood News, Today ...
          </h2>

          <p className="text-gray-700 text-sm mt-1">
            1 day ago · <strong>Entertainment News India:</strong> Find the latest Hollywood, Bollywood today's news headlines, 
            tv news, read new movie reviews. Get upcoming movies release date, celebrity videos, photos,...
          </p>

          {/* IMAGE ROW */}
          <div className="flex gap-3 mt-4">
            <Image
              src="https://sp.yimg.com/ib/th/id/OIP.OQMOIZV_5rQ8IxJWaOFOUwAAAA?pid=Api&w=148&h=148&c=7&dpr=2&rs=1"
              alt="image-1"
              width={160}
              height={120}
              className="rounded-md object-cover"
            />
            <Image
              src="https://sp.yimg.com/ib/th/id/OIP.oF6hePyxR7qoDzjDox9YQAAAAA?pid=Api&w=148&h=148&c=7&dpr=2&rs=1"
              alt="image-2"
              width={160}
              height={120}
              className="rounded-md object-cover"
            />
            <Image
              src="https://sp.yimg.com/ib/th/id/OIP.shm9nh5nCqVbAP3kezCHXAAAAA?pid=Api&w=148&h=148&c=7&dpr=2&rs=1"
              alt="image-3"
              width={160}
              height={120}
              className="rounded-md object-cover"
            />
            <Image
              src="https://sp.yimg.com/ib/th/id/OIP.DUvg54uqjZmBhVNlGmC1hQAAAA?pid=Api&w=148&h=148&c=7&dpr=2&rs=1"
              alt="image-4"
              width={160}
              height={120}
              className="rounded-md object-cover"
            />
          </div>
        </div>

        {/* RESULT 2 */}
        <div className="border-b pb-6">
          <p className="text-sm text-gray-500">news18.com › entertainment</p>

          <h2 className="text-xl text-blue-700 font-semibold hover:underline cursor-pointer">
            Entertainment News: Bollywood & Hollywood News, Celebrity ...
          </h2>

          <p className="text-gray-700 text-sm mt-1">
            Get the latest entertainment news from Bollywood, Hollywood, Regional Cinema, web series, 
            movie reviews, TV news, celebrity gossip, movie releases, and interviews on News18.
          </p>
        </div>

        {/* RESULT 3 */}
        <div>
          <p className="text-sm text-gray-500">timesofindia.indiatimes.com › entertainment</p>

          <h2 className="text-xl text-blue-700 font-semibold hover:underline cursor-pointer">
            Latest and Trending Entertainment News, Celebrity News, Movie ...
          </h2>

          <p className="text-gray-700 text-sm mt-1">
            Catch up on the latest entertainment news, movie reviews, celebrity gossip, and much more with 
            Times of India's entertainment section. Get in-depth coverage of Bollywood, Hollywood, and...
          </p>

          {/* IMAGE ROW */}
          <div className="flex gap-3 mt-4">
            <Image
              src="https://sp.yimg.com/ib/th?&id=ODL.7f9f4d0b297e5c4e5df03b0ce7dccdd4&w=200&h=107&c=4&dpr=2&rs=1"
              alt="image-5"
              width={160}
              height={120}
              className="rounded-md object-cover"
            />
            <Image
              src="https://sp.yimg.com/ib/th?&id=ODL.950c31be1784dc0acdd2ccac83e6d607&w=200&h=107&c=4&dpr=2&rs=1"
              alt="image-6"
              width={160}
              height={120}
              className="rounded-md object-cover"
            />
            <Image
              src="https://sp.yimg.com/ib/th?&id=ODL.e3e32956a33d115d8c020c6ca952102c&w=200&h=107&c=4&dpr=2&rs=1"
              alt="image-7"
              width={160}
              height={120}
              className="rounded-md object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
