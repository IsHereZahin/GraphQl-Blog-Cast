import { getAllPosts } from "@/queries/blog-data";
import LatestPost from "./LatestPost";
import PostCard from "./PostCard";

export default async function PostList() {
    // get all posts
    const posts = await getAllPosts();
    // get latest post
    const latestPost = posts[0].node;
    // get rest of the posts
    const restPosts = posts.slice(1);

    return (
        <section className="bg-backgroundPaper py-12 px-4 sm:px-8 lg:px-16">
            <div className="max-w-7xl mx-auto">
                <LatestPost post={latestPost} />

                {restPosts.length > 0 && (
                    <>
                        <h2 className="text-2xl font-semibold mt-16 mb-6 text-gray-800">More Posts</h2>
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {restPosts.map((post) => (
                                <PostCard key={post?.node?.slug} post={post?.node} />
                            ))}
                        </div>

                        <div className="flex justify-center mt-12">
                            <button className="cursor-pointer inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-6 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 transition duration-200 shadow-sm">
                                Show More Posts
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}