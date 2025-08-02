import { getFormattedDate } from "@/utils";
import Image from "next/image";
import Link from "next/link";

export default function LatestPost({ post }) {
    return (
        <Link href={`/posts/${post.slug}`} className="block group">
            <div className="relative flex flex-col lg:flex-row items-center gap-8">
                <Image
                    src={post.coverImage?.url}
                    alt={post.title}
                    width={800}
                    height={600}
                    className="w-full lg:w-2/3 rounded-2xl shadow-md object-cover transition-transform group-hover:scale-105"
                />
                <div className="mt-6 lg:mt-0">
                    <h2 className="text-3xl font-bold text-gray-900 group-hover:underline">{post.title}</h2>
                    <p className="text-sm text-gray-500 mt-2">Posted on {getFormattedDate(post.publishedAt)}</p>
                    <p className="mt-4 text-gray-700 text-base">{post.brief}</p>
                </div>
            </div>
        </Link>
    );
}