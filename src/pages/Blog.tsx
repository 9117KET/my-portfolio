import { useMemo } from "react";
import { useSearchParams } from "react-router";
import BlogCard from "../components/BlogCard";
import Container from "../components/Container";
import CategoryFilter from "../components/writing/CategoryFilter";
import PageMeta from "../components/writing/PageMeta";
import { canonicalFor } from "../components/writing/meta";
import {
  postCategories,
  postsInCategory,
  sortNewestFirst,
} from "../components/writing/posts";
import { posts } from "../data/blog-posts";

/**
 * The Writing index. Serves /writing and /blog (one page, one canonical:
 * /writing). Posts are listed newest first; the category filter is built
 * from the data and kept in the address (?category=...), so a filtered list
 * can be linked to and Back works.
 */
export default function Blog() {
  const [params, setParams] = useSearchParams();
  const sorted = useMemo(() => sortNewestFirst(posts), []);
  const categories = useMemo(() => postCategories(sorted), [sorted]);

  const asked = params.get("category");
  const selected = asked !== null && categories.includes(asked) ? asked : null;
  const shown = postsInCategory(sorted, selected);

  const select = (category: string | null) => {
    setParams(category === null ? {} : { category }, {
      replace: true,
      preventScrollReset: true,
    });
  };

  return (
    <Container className="pb-[88px] pt-14">
      {/* One canonical for both addresses: /blog is the old name. */}
      <PageMeta title="Writing" canonical={canonicalFor("/writing")} />
      <div className="max-w-[70ch]">
        <h1 className="text-[clamp(36px,4.6vw,56px)] leading-[1.05]">
          Writing
        </h1>

        <div className="mt-8">
          <CategoryFilter
            categories={categories}
            selected={selected}
            onSelect={select}
          />
        </div>

        <p className="mt-8 text-[15px] text-muted" aria-live="polite">
          {shown.length === 1 ? "1 post" : `${shown.length} posts`}
        </p>
        <ul className="mt-2 border-t border-rule">
          {shown.map((post) => (
            <BlogCard
              key={post.id}
              id={post.id}
              title={post.title}
              date={post.date}
              category={post.category}
              description={post.description}
            />
          ))}
        </ul>
      </div>
    </Container>
  );
}
