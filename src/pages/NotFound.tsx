import ButtonLink from "../components/ButtonLink";
import Container from "../components/Container";
import PageMeta from "../components/writing/PageMeta";

/**
 * The not-found view: heading, one sentence, two ways on, and noindex.
 * CaseStudy renders it for an unknown slug, so it is exported on its own.
 */
export function NotFoundView() {
  return (
    <Container className="pb-24 pt-14 sm:pt-20">
      <PageMeta title="Page not found" noindex />
      <h1 className="max-w-[20ch] text-[clamp(36px,4.6vw,56px)] leading-[1.05]">
        This page does not exist
      </h1>
      <p className="mt-4 max-w-[36em] text-[20px] text-ink-soft">
        Check the address, or go on from one of these pages.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-3.5">
        <ButtonLink to="/">Go to the home page</ButtonLink>
        <ButtonLink to="/work" variant="outline">
          See the work
        </ButtonLink>
      </div>
    </Container>
  );
}

export default function NotFound() {
  return <NotFoundView />;
}
