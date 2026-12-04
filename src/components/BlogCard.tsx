import { memo } from "react";
import { Link } from "react-router";
import { formatDate } from "../utils/Date";
import { isoDate } from "./writing/posts";

interface BlogCardProps {
  id: string;
  title: string;
  date: string;
  category: string;
  description: string;
}

/**
 * One post in the Writing list: date, title (an h2 that links to the post),
 * the one-line description and the category as plain text. A row, not a
 * card: no border box, no shadow, no hover lift.
 */
const BlogCard = memo(function BlogCard({
  id,
  title,
  date,
  category,
  description,
}: BlogCardProps) {
  return (
    <li className="border-b border-rule py-6">
      <p className="text-[15px] text-muted">
        <time dateTime={isoDate(date)}>{formatDate(date)}</time>, {category}
      </p>
      <h2 className="mt-1.5 text-[22px] leading-snug">
        <Link
          to={`/blog/${id}`}
          className="text-ink no-underline hover:text-accent hover:underline"
        >
          {title}
        </Link>
      </h2>
      <p className="mt-2 text-ink-soft">{description}</p>
    </li>
  );
});

export default BlogCard;
