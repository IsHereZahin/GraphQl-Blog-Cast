import { getClient } from "@/lib/grapQLClient"
import { gql } from "graphql-request";

// get all posts
export const getAllPosts = async (tags) => {
    const client = getClient();

    const data = await client.request(gql`
        query allPosts($tags: [ObjectId!]) {
            publication(host: "blog.greenroots.info") {
                title
                posts(first: 20, filter:{tags: $tags}) {
                    pageInfo{
                        hasNextPage
                        endCursor
                    }
                    edges {
                    node {
                        author{
                            name
                            profilePicture
                        }
                        title
                        subtitle
                        brief
                        slug
                        coverImage {
                            url
                        }
                        tags {
                            name
                            slug
                            id
                        }
                        publishedAt
                        readTimeInMinutes
                        }
                    }
                }
            }
        }`, { tags: tags }
    );

    return data.publication.posts.edges;
};

// get single post
export const getPost = async (slug) => {
    const client = getClient();

    const data = await client.request(gql`
        query postDetails($slug: String!) {
            publication(host: "blog.greenroots.info") {
                post(slug: $slug) {
                    author{
                        name
                        profilePicture
                    }
                    publishedAt
                    title
                    subtitle
                    readTimeInMinutes
                    content{
                        html
                    }
                    tags {
                        name
                        slug
                        id
                    }
                    coverImage {
                        url
                    }
                }
            }
        }`,{ slug: slug }
    );

    return data.publication.post;
};