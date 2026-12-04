import { Link } from "react-router";
import Container from "../Container";
import SectionHeading from "../SectionHeading";
import { posts } from "../../data/blog-posts";
import { isoDay, monthYear, newestPosts } from "./homeData";

export default function HomeWriting() {
  return (
    <Container as="section" id="writing" className="py-14 sm:py-[72px]">
      <SectionHeading
        action={<Link to="/writing">{`All ${posts.length} posts`}</Link>}
      >
        Writing
      </SectionHeading>
      <ul className="mt-8 flex flex-wrap gap-8">
        {newestPosts(posts, 3).map((post) => (
          <li key={post.id} className="min-w-0 flex-[1_1_300px]">
            <Link
              to={`/blog/${post.id}`}
              className="group block text-ink no-underline"
            >
              <h3 className="text-[22px] font-[650] leading-[1.2] group-hover:text-accent group-hover:underline">
                {post.title}
              </h3>
              <p className="mt-2 text-base text-muted">
                <time dateTime={isoDay(post.date)}>{monthYear(post.date)}</time>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
