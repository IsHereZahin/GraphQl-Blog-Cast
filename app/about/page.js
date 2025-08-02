export default function AboutPage() {
    return (
        <main className="min-h-[84.9vh] bg-backgroundPaper px-4 py-16 flex items-center justify-center">
            <div className="max-w-2xl w-full space-y-8 text-center">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                    About This Project
                </h1>

                <p className="text-lg text-gray-700 dark:text-gray-300">
                    This web application is built solely for <span className="font-semibold text-blue-600">learning and personal development</span>. It serves as a playground to explore technologies like <span className="font-medium">Next.js</span>, <span className="font-medium">Tailwind CSS</span>, and <span className="font-medium">GraphQL</span>.
                </p>

                <p className="text-base text-gray-600 dark:text-gray-400">
                    The app uses <code className="bg-gray-100 dark:bg-gray-800 text-sm px-2 py-1 rounded">graphql-request</code> to fetch blog data from a GraphQL API and render posts dynamically. It&apos;s not meant for production — purely educational.
                </p>

                <div className="text-left space-y-3">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">📚 Useful Learning Resources:</h2>
                    <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 text-sm">
                        <li>
                            <a href="https://graphql.org/learn/" target="_blank" className="text-blue-600 hover:underline">Official GraphQL Documentation</a>
                        </li>
                        <li>
                            <a href="https://www.howtographql.com/" target="_blank" className="text-blue-600 hover:underline">How to GraphQL – Fullstack Tutorial</a>
                        </li>
                        <li>
                            <a href="https://gql.hashnode.com/" target="_blank" className="text-blue-600 hover:underline">Hashnode GraphQL Learning Hub</a>
                        </li>
                        <li>
                            <a href="https://www.npmjs.com/package/graphql-request" target="_blank" className="text-blue-600 hover:underline">graphql-request on npm</a>
                        </li>
                    </ul>
                </div>
            </div>
        </main>
    );
}