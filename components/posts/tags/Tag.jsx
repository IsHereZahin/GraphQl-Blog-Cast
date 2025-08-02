import Link from "next/link";

export default function Tag({ tag }) {
    return (
        <Link
            href={`/tags/${tag.id}`}
            className="m-1 inline-block cursor-pointer bg-gray-600 hover:bg-gray-700 text-white rounded-md px-3 py-1 text-xs transition duration-200"
        >
            #{tag.name}
        </Link>
    );
}