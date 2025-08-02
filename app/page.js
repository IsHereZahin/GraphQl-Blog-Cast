import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-[84.9vh] bg-backgroundPaper flex items-center justify-center px-4 py-12">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
            Discover Ideas, <br /> Code & Learn with{" "}
            <span className="text-gray-600 dark:text-gray-300">Blog Cast</span>
          </h1>

          <p className="text-lg text-gray-700 dark:text-gray-400 max-w-xl">
            <span className="font-semibold">Blog Cast</span> একটি লার্নিং-ভিত্তিক প্ল্যাটফর্ম, যেখানে প্রোগ্রামিং ও ওয়েব ডেভেলপমেন্ট বিষয়ক অভিজ্ঞতা ও জ্ঞান সহজ ভাষায় শেয়ার করা হয়। নতুন কিছু শেখার জন্য প্রতিদিন আমাদের ব্লগ ঘুরে যাও!
          </p>

          <Link
            href="/posts"
            className="cursor-pointer inline-flex items-center justify-center rounded-xl bg-gray-800 text-white text-sm font-semibold px-6 py-3 shadow-md hover:bg-gray-900 transition-colors duration-200"
            aria-label="Explore Blog Posts"
          >
            🚀 Explore Blog Posts
          </Link>
        </div>

        {/* Right Image */}
        <div className="hidden lg:block">
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Blog Cast platform overview"
            width={600}
            height={600}
            className="w-full max-w-md mx-auto rounded-2xl shadow-xl object-cover"
          />
        </div>
      </div>
    </main>
  );
}