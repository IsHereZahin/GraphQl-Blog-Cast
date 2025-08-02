import Link from "next/link";
import { getAllPosts } from "@/queries/blog-data";
import PostList from "@/components/posts/PostList";

export default async function PostByTagPage({ params: { id } }) {
    const posts = await getAllPosts([id]);

    const foundTag = posts?.[0]?.node?.tags?.find((tag) => tag.id === id);
    const tagName = foundTag?.name || "Unknown";

    return (
        <main className="min-h-screen px-4 py-12">
            <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    {posts?.length > 0
                        ? `${posts.length} post${posts.length > 1 ? "s" : ""} found for the tag `
                        : "No posts found for the tag "}
                    <span className="text-blue-600 font-bold">#{tagName}</span>
                </h2>

                <Link
                    href="/posts"
                    className="text-sm text-gray-600 underline hover:text-blue-500 transition"
                >
                    ← See all posts
                </Link>
            </div>

            {posts?.length > 0 ? (
                <PostList posts={posts} />
            ) : (
                <p className="text-gray-500 dark:text-gray-400">
                    Currently, no blog posts are available under this tag.
                </p>
            )}
        </main>
    );
}