import PostList from "@/components/posts/PostList";
import { getAllPosts } from "@/queries/blog-data";

export default async function BlogsPage() {
    // get all posts
    const posts = await getAllPosts();

    return <PostList posts={posts} />;
}