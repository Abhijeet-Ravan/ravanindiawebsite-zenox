import Link from 'next/link';
import Image from 'next/image';
import '../blog/blog.css';
import { BLOGS, AUTHORS } from './data';
import Nav from '../_components/Nav';
import Footer from '../_components/Footer';

export const metadata = {
  title: 'Blog | Agni by Ravan.ai — Voice AI Insights for India',
  description: 'Expert insights on voice AI for Indian businesses — Hinglish NLP, RBI compliance, NBFC collections, EdTech lead gen, and building voice AI that works pan-India.',
};

const UNSPLASH_BASE = 'https://images.unsplash.com';

function BlogCard({ post, size = 'grid' }) {
  const author = AUTHORS[post.author];
  const isLarge = size === 'featured';

  if (isLarge) {
    return (
      <Link href={`/blog/${post.slug}`} className="blog-featured-card">
        <div className="blog-featured-img">
          <Image
            src={`${UNSPLASH_BASE}/${post.image}?auto=format&fit=crop&w=900&q=75`}
            alt={post.title}
            width={900}
            height={506}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="blog-featured-body">
          <span className="blog-category">{post.category}</span>
          <h2 className="blog-featured-h">{post.title}</h2>
          <p className="blog-featured-excerpt">{post.excerpt}</p>
          <div className="blog-meta">
            <div className="blog-meta-avatar">{author.initials}</div>
            <div className="blog-meta-text">
              <span className="blog-meta-author">{author.name}</span>
              <span className="blog-meta-date">{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
            <span className="blog-read-time">{post.readTime}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="blog-card">
      <div className="blog-card-img">
        <Image
          src={`${UNSPLASH_BASE}/${post.image}?auto=format&fit=crop&w=600&q=70`}
          alt={post.title}
          width={600}
          height={338}
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
      </div>
      <div className="blog-card-body">
        <span className="blog-card-cat">{post.category}</span>
        <h3 className="blog-card-h">{post.title}</h3>
        <p className="blog-card-excerpt">{post.excerpt}</p>
        <div className="blog-card-meta">
          <span className="blog-card-meta-author">{AUTHORS[post.author].name}</span>
          <span className="blog-card-meta-date">{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>
      </div>
    </Link>
  );
}

export default function BlogPage() {
  const featured = BLOGS.filter(b => b.featured).slice(0, 2);
  const rest = BLOGS.filter(b => !b.featured);

  const categories = ['All', ...Array.from(new Set(BLOGS.map(b => b.category)))];

  return (
    <div className="blog-page">
      <Nav />
      <main className="blog-main">
        <div className="blog-page-hero">
          <span className="blog-eyebrow">Knowledge Base</span>
          <h1>Voice AI insights<br />for <em>Indian</em> business</h1>
          <p>Expert writing on Hinglish NLP, RBI compliance, telesales automation, and building voice AI that actually works across India&apos;s 22 languages.</p>
        </div>

        <div className="blog-featured">
          {featured.map(post => (
            <BlogCard key={post.slug} post={post} size="featured" />
          ))}
        </div>

        <p className="blog-section-label">All Articles — {BLOGS.length} posts</p>

        <div className="blog-grid">
          {rest.map(post => (
            <BlogCard key={post.slug} post={post} size="grid" />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
