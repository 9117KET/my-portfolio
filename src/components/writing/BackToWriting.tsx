import { Link } from "react-router";
import Icon from "../Icon";

/** The link at the top of an article back to the Writing list. */
export default function BackToWriting() {
  return (
    <Link
      to="/writing"
      className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-[16px] text-accent no-underline hover:text-ink hover:underline"
    >
      <Icon name="arrow-left" size={18} />
      Back to writing
    </Link>
  );
}
