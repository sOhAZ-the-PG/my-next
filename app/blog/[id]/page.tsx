import { fetchBlogById } from '../../../lib/api-client';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const blog = await fetchBlogById(id);

  if (!blog) {
    notFound();
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link 
        href="/blog" 
        className="text-blue-600 dark:text-blue-400 hover:underline mb-6 inline-block"
      >
        &larr; Back to Blog List
      </Link>
      <article className="prose dark:prose-invert">
        <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
        <div className="text-lg text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
          {blog.detail}
        </div>
      </article>
    </div>
  );
}
