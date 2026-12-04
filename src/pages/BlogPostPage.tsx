import { useParams } from "react-router";
import ButtonLink from "../components/ButtonLink";
import Container from "../components/Container";
import BackToWriting from "../components/writing/BackToWriting";
import PageMeta from "../components/writing/PageMeta";
import { isoDate } from "../components/writing/posts";
import { posts } from "../data/blog-posts";
import { siteName, siteUrl } from "../data/constants";
import type { Post } from "../types/post";
import { canonicalUrl } from "../utils/url";
import BlogPost from "./BlogPost";

/** Schema.org BlogPosting, so search engines can show the post as an article. */
function structuredData(post: Post, url: string) {
  const published = isoDate(post.date) ?? post.date;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    author: { "@type": "Person", name: siteName, url: siteUrl },
    datePublished: published,
    dateModified: published,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

/** /blog/:postId. An unknown id keeps the address and says so, with noindex. */
export default function BlogPostPage() {
  const { postId } = useParams();
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <Container className="pb-24 pt-10">
        <PageMeta title="Post not found" noindex />
        <BackToWriting />
        <h1 className="mt-10 text-[clamp(36px,4.6vw,56px)] leading-[1.05]">
          Post not found
        </h1>
        <p className="mt-4 max-w-[36em] text-[20px] text-ink-soft">
          There is no post at this address.
        </p>
        <div className="mt-9">
          <ButtonLink to="/writing">See all posts</ButtonLink>
        </div>
      </Container>
    );
  }

  return (
    <Container className="pb-24 pt-10">
      <PageMeta
        title={post.title}
        description={post.description}
        type="article"
      >
        <script type="application/ld+json">
          {JSON.stringify(structuredData(post, canonicalUrl()))}
        </script>
      </PageMeta>

      <div className="max-w-[65ch]">
        <BackToWriting />
        <div className="mt-8">
          <BlogPost
            title={post.title}
            category={post.category}
            content={post.content}
            date={post.date}
            description={post.description}
          />
        </div>
      </div>
    </Container>
  );
}
