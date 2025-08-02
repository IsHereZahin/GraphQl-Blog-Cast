import { getFormattedDate } from "@/utils";
import Image from "next/image";

export default function PostDetails({ post }) {
    return (
        <article className="bg-white rounded-2xl shadow-md p-6 sm:p-10 flex flex-col gap-6">
            <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-xl overflow-hidden">
                <Image
                    className="object-cover"
                    src={post?.coverImage?.url}
                    alt={post?.title}
                    fill
                    priority
                />
            </div>

            <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-bold text-gray-900 leading-tight">{post?.title}</h1>
                <span className="text-sm text-gray-500">Posted on {getFormattedDate(post?.publishedAt)}</span>
                {post?.subtitle && <h2 className="text-xl text-gray-600">{post?.subtitle}</h2>}
            </div>

            <div
                className="post-content"
                dangerouslySetInnerHTML={{ __html: post?.content.html }}
            />
        </article>
    );
}