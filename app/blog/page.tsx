import Link from 'next/link';
import { fetchBlogs } from '../../lib/api-client';

export default async function BlogPage() {
  const blogs = await fetchBlogs();

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Blog List</h1>
      <div className="grid gap-6">
        {blogs.map((blog) => (
          <Link
            key={blog.id}
            href={`/blog/${blog.id}`}
            className="block p-6 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-gray-900"
          >
            <h2 className="text-xl font-semibold mb-2 text-blue-600 dark:text-blue-400">
              {blog.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
              {blog.detail}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
