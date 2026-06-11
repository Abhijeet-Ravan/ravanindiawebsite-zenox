import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import '../blog.css';
import { BLOGS, AUTHORS } from '../data';
import Nav from '../../_components/Nav';
import Footer from '../../_components/Footer';

const UNSPLASH_BASE = 'https://images.unsplash.com';

export async function generateStaticParams() {
  return BLOGS.map(b => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOGS.find(b => b.slug === slug);
  if (!post) return {};
  return {
    title: post.seoTitle,
    description: post.seoDesc,
    openGraph: {
      title: post.seoTitle,
      description: post.seoDesc,
      images: [`${UNSPLASH_BASE}/${post.image}?auto=format&fit=crop&w=1200&q=80`],
    },
  };
}

export default async function BlogDetail({ params }) {
  const { slug } = await params;
  const post = BLOGS.find(b => b.slug === slug);
  if (!post) notFound();

  const author = AUTHORS[post.author];
  const related = BLOGS.filter(b => b.slug !== slug && b.category === post.category).slice(0, 3);
  const fallbackRelated = BLOGS.filter(b => b.slug !== slug).slice(0, 3);
  const relatedPosts = related.length >= 2 ? related : fallbackRelated;

  const formattedDate = new Date(post.date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <div className="blog-page">
      <Nav />
      <main className="blog-detail-main">
        <nav className="blog-detail-breadcrumb">
          <Link href="/">Home</Link>
          <span>›</span>
          <Link href="/blog">Blog</Link>
          <span>›</span>
          <span>{post.category}</span>
        </nav>

        <div className="blog-detail-hero">
          <span className="blog-detail-cat">{post.category}</span>
          <h1 className="blog-detail-h">{post.title}</h1>
          <p className="blog-detail-sub">{post.excerpt}</p>

          <div className="blog-detail-meta">
            <div className="blog-meta-avatar">{author.initials}</div>
            <div className="blog-meta-text">
              <span className="blog-detail-author">{author.name}</span>
              <span className="blog-detail-date">{author.role}</span>
            </div>
            <span className="blog-detail-readtime">{formattedDate} &nbsp;·&nbsp; {post.readTime}</span>
          </div>
        </div>

        <div className="blog-detail-cover">
          <Image
            src={`${UNSPLASH_BASE}/${post.image}?auto=format&fit=crop&w=1200&q=80`}
            alt={post.title}
            width={1200}
            height={675}
            priority
          />
        </div>

        <article
          className="blog-article"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="blog-tags">
          {post.tags.map(tag => (
            <span key={tag} className="blog-tag">{tag}</span>
          ))}
        </div>

        <div className="blog-detail-cta">
          <h3>Ready to deploy voice AI that <em>speaks India?</em></h3>
          <p>Agni handles Hinglish, regional dialects, RBI-compliant call flows, and sub-300ms latency — built specifically for Indian enterprises.</p>
          <div className="blog-detail-cta-btns">
            <Link href="/#contact" className="btn-primary">Book a free demo</Link>
            <Link href="/roi-calculator" className="btn-ghost">Calculate your ROI</Link>
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <div className="blog-related">
            <p className="blog-related-label">Related Articles</p>
            <div className="blog-related-grid">
              {relatedPosts.map(rp => (
                <Link key={rp.slug} href={`/blog/${rp.slug}`} className="blog-card">
                  <div className="blog-card-img">
                    <Image
                      src={`${UNSPLASH_BASE}/${rp.image}?auto=format&fit=crop&w=600&q=70`}
                      alt={rp.title}
                      width={600}
                      height={338}
                    />
                  </div>
                  <div className="blog-card-body">
                    <span className="blog-card-cat">{rp.category}</span>
                    <h3 className="blog-card-h">{rp.title}</h3>
                    <div className="blog-card-meta">
                      <span className="blog-card-meta-author">{AUTHORS[rp.author].name}</span>
                      <span className="blog-card-meta-date">{rp.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
