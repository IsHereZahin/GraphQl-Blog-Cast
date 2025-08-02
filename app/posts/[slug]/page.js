import PostDetails from "@/components/posts/PostDetails";
import { getPost } from "@/queries/blog-data";
import { notFound } from "next/navigation";

export default async function SinglePostPage({ params: { slug } }) {
    const post = await getPost(slug);

    if (!post) {
        return notFound();
    }

    return <PostDetails post={post} />;
}