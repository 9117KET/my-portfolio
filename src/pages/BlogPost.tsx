import {
  Suspense,
  lazy,
  useEffect,
  useRef,
  type ComponentType,
  type LazyExoticComponent,
  type RefObject,
} from "react";
import ShareButton from "../components/ShareButton";
import { isoDate } from "../components/writing/posts";
import { canonicalUrl } from "../utils/url";
import { formatDate } from "../utils/Date";

// Each article is its own chunk, keyed by the `content` field of the post.
const articles = new Map<string, LazyExoticComponent<ComponentType>>([
  ["AIAfrica", lazy(() => import("../articles/AIAfrica"))],
  ["KETAcademyPodcast", lazy(() => import("../articles/KETAcademyPodcast"))],
  ["MLBasics", lazy(() => import("../articles/MLBasics"))],
  ["ReactPatterns", lazy(() => import("../articles/ReactPatterns"))],
  ["TypeScriptTips", lazy(() => import("../articles/TypeScriptTips"))],
  ["AIEthics", lazy(() => import("../articles/AIEthics"))],
  ["PhilEthics", lazy(() => import("../articles/PhilEthics"))],
  ["KETAcademyJourney", lazy(() => import("../articles/KETAcademyJourney"))],
  [
    "RateProfessorJourney",
    lazy(() => import("../articles/RateProfessorJourney")),
  ],
  ["DeepblockJourney", lazy(() => import("../articles/DeepblockJourney"))],
  ["LLMUnderstanding", lazy(() => import("../articles/LLMUnderstanding"))],
  ["AIHumanDev", lazy(() => import("../articles/AIHumanDev"))],
  ["CodeReadingSkills", lazy(() => import("../articles/CodeReadingSkills"))],
  ["AIAndLearning", lazy(() => import("../articles/AIAndLearning"))],
  ["RateProfessorLegal", lazy(() => import("../articles/RateProfessorLegal"))],
  ["AWSBedrockRAG", lazy(() => import("../articles/AWSBedrockRAG"))],
  [
    "IoTRecommendationFramework",
    lazy(() => import("../articles/IoTRecommendationFramework")),
  ],
  ["Neo4jGenAIWorkshop", lazy(() => import("../articles/Neo4jGenAIWorkshop"))],
  [
    "OntologyPhysicsTutor",
    lazy(() => import("../articles/OntologyPhysicsTutor")),
  ],
]);

// The article files were written for the old design. Their headings, lists,
// code and tables are restyled here, from the wrapper, so the 19 files keep
// their markup. Descendant selectors ([&_h2]) outrank the files' own
// utilities, so the tokens win. Wide blocks scroll inside themselves.
const body = [
  "text-[17px] leading-[1.65] text-ink-soft",
  "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:font-heading [&_h2]:text-[28px] [&_h2]:font-[650] [&_h2]:leading-tight [&_h2]:text-ink",
  "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:font-heading [&_h3]:text-[22px] [&_h3]:font-[650] [&_h3]:leading-snug [&_h3]:text-ink",
  "[&_h4]:mt-6 [&_h4]:mb-2 [&_h4]:font-heading [&_h4]:text-[19px] [&_h4]:font-[650] [&_h4]:text-ink",
  "[&_strong]:font-semibold [&_strong]:text-ink",
  "[&_a]:text-accent [&_a]:underline [&_a:hover]:text-ink",
  "[&_li]:pl-1 [&_ul]:marker:text-muted [&_ol]:marker:text-muted",
  "[&_code]:font-mono [&_code]:text-[15px]",
  "[&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-panel [&_pre]:border [&_pre]:border-rule [&_pre]:bg-surface [&_pre]:p-4 [&_pre]:text-[15px]",
  "[&_.font-mono]:max-w-full [&_.font-mono]:overflow-x-auto",
  "[&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:text-[15px]",
  "[&_.bg-surface-container]:bg-surface [&_.bg-surface-container]:border [&_.bg-surface-container]:border-rule [&_.bg-surface-container>:first-child]:mt-0",
  "[overflow-wrap:anywhere]",
].join(" ");

/**
 * Wide code blocks and tables scroll sideways inside themselves. A keyboard
 * can only scroll what it can focus, so each one joins the tab order. The
 * article arrives lazily, hence the observer.
 */
function useFocusableScrollRegions(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mark = () => {
      root.querySelectorAll<HTMLElement>("pre, table").forEach((el) => {
        if (!el.hasAttribute("tabindex")) el.tabIndex = 0;
      });
    };
    mark();
    const observer = new MutationObserver(mark);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [ref]);
}

interface BlogPostProps {
  title: string;
  date: string;
  /** Key of the article component, from the post's `content` field. */
  content: string;
  category: string;
  description?: string;
}

/** The article column: date and category once, title, lead, Share, body. */
export default function BlogPost({
  title,
  date,
  content,
  category,
  description = "",
}: BlogPostProps) {
  const Article = articles.get(content);
  const bodyRef = useRef<HTMLDivElement>(null);
  useFocusableScrollRegions(bodyRef);

  return (
    <article>
      <header>
        <p className="text-[15px] text-muted">
          <time dateTime={isoDate(date)}>{formatDate(date)}</time>, {category}
        </p>
        <h1 className="mt-3 text-[clamp(34px,4.4vw,52px)] leading-[1.08]">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 text-[20px] leading-normal text-ink-soft">
            {description}
          </p>
        ) : null}
        <div className="mt-6">
          <ShareButton
            title={title}
            url={canonicalUrl()}
            description={description}
          />
        </div>
      </header>

      <div ref={bodyRef} className={`mt-10 border-t border-rule pt-2 ${body}`}>
        {Article ? (
          <Suspense
            fallback={
              <p role="status" className="py-12 text-muted">
                Loading the article…
              </p>
            }
          >
            <Article />
          </Suspense>
        ) : (
          <p className="py-12">This article is not available.</p>
        )}
      </div>
    </article>
  );
}
