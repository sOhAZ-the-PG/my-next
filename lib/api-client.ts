import { Blog } from '../app/api/blogs/route';

const getBaseUrl = () => {
  // If we are in a browser environment (though these are Server Components)
  if (typeof window !== 'undefined') {
    return '';
  }
  // Vercel provides VERCEL_URL environment variable automatically
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  // Fallback to localhost for local development
  return 'http://localhost:3000';
};

export const fetchBlogs = async (): Promise<Blog[]> => {
  const baseUrl = getBaseUrl();
  const response = await fetch(`${baseUrl}/api/blogs`, {
    cache: 'no-store', // Ensure we don't cache old data during dev
  });

  if (!response.ok) {
    throw new Error('Failed to fetch blogs');
  }

  const data = await response.json();
  return data.blogs;
};

export const fetchBlogById = async (id: string): Promise<Blog | undefined> => {
  const baseUrl = getBaseUrl();
  const response = await fetch(`${baseUrl}/api/blogs`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch blogs');
  }

  const data = await response.json();
  return data.blogs.find((b: Blog) => b.id === parseInt(id));
};
