import { getAllBlogs } from "../../../lib/blogs";
import Link from "next/link";

export default function BlogListPage() {
  const blogs = getAllBlogs();

  return (
    <div className='page-content page-blog-list'>
      <div className='page-intro mb-12'>
        <p className='eyebrow mb-3'>Notes from the build log</p>
        <h1 className='mb-3 text-5xl font-black tracking-tight'>Writing on the web.</h1>
        <p className='max-w-2xl text-lg text-[var(--muted)]'>Lessons, experiments, and practical notes from building full-stack products.</p>
      </div>
      <ul className='page-section blog-list'>
        {blogs.map((blog) => (
          <li key={blog.slug} className='blog-list-item'>
            <Link
              href={`/blog/${blog.slug}`}
              className='text-2xl font-black text-[var(--foreground)] hover:text-primary-dark dark:hover:text-primary'
            >
              {blog.title}
            </Link>
            <p className='mt-2 text-xs font-bold uppercase tracking-wider text-[var(--muted)]'>
              {new Date(blog.date).toLocaleDateString()}
            </p>
            <p className='mt-3 text-[var(--foreground)]/80'>{blog.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
