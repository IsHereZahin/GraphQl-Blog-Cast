import { getFormattedDate } from "@/utils";
import Image from "next/image";
import Tag from "./tags/Tag";

export default function PostDetails({ post }) {
    return (
        <article className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6 sm:p-10 flex flex-col gap-6">
            {/* Cover Image */}
            <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-xl overflow-hidden">
                <Image
                    className="object-cover"
                    src={post?.coverImage?.url}
                    alt={post?.title || "Blog Post Cover"}
                    fill
                    priority
                />
            </div>

            {/* Title, Date, Subtitle */}
            <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                    {post?.title}
                </h1>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                    Posted on {getFormattedDate(post?.publishedAt)}
                </span>
                {post?.subtitle && (
                    <h2 className="text-xl text-gray-600 dark:text-gray-300">{post.subtitle}</h2>
                )}
            </div>

            {/* Tags */}
            {post?.tags?.length > 0 && (
                <div className="flex flex-wrap mb-4">
                    {post.tags.map((tag) => (
                        <Tag tag={tag} key={tag.id} />
                    ))}
                </div>
            )}

            {/* Main Content */}
            <div
                className="post-content prose max-w-none prose-blue dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: post?.content?.html }}
            />
        </article>
    );
}