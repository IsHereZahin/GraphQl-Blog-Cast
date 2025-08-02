import { getFormattedDate } from "@/utils";
import Image from "next/image";
import Link from "next/link";

export default function PostCard({ post }) {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <Link href={`/posts/${post.slug}`} className="block group h-full">
                <Image
                    src={post.coverImage.url}
                    alt={post.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-5">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-black/80">
                        {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Posted on {getFormattedDate(post.publishedAt)}
                    </p>
                    <p className="mt-3 text-gray-700 text-sm">{post.brief}</p>
                </div>
            </Link>
        </div>
    );
}