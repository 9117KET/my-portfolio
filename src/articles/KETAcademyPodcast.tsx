import { useCallback, useState } from "react";
import ExternalLink from "../components/ExternalLink";

// The Spotify player is a third-party frame: it is only inserted after the
// reader asks for it, so opening this page sends nothing to Spotify.
export default function KETAcademyPodcast() {
  const episodeId = "5IQxtulReUdqLHbll5hjkN";
  const embedSrc = `https://open.spotify.com/embed/episode/${episodeId}`;
  const directLink = `https://open.spotify.com/episode/${episodeId}`;
  const [playerShown, setPlayerShown] = useState(false);
  // A stable callback ref runs once when the player is inserted, not on every
  // render. The button that was focused is gone; focus moves to the player.
  const focusPlayer = useCallback((frame: HTMLIFrameElement | null) => {
    frame?.focus();
  }, []);
  return (
    <div className="font-body mb-4 max-w-none">
      {/* Introduction */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-on-surface">
          Episode Overview
        </h2>
        <p className="mb-6">
          Kinlo Ephriam, a visionary young changemaker and YCM Ambassador, whose
          mission is to transform the educational sector beyond local
          boundaries. Kinlo's initiative, KET Academy, is a reflection of his
          resilience, commitment, and passion for making a difference.
        </p>
      </div>

      {/* Key Topics */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-on-surface">
          What You'll Learn
        </h2>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            The essential elements required to support and foster young
            changemakers within the educational system.
          </li>
          <li>
            Strategies for staying motivated and overcoming entrepreneurial
            challenges.
          </li>
          <li>How to gain support from others around you.</li>
        </ul>
      </section>

      {/* Description */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-on-surface">
          About This Episode
        </h2>
        <p>
          Discover what it takes to seize an opportunity and leap into action as
          Kinlo shares his experiences and insights. From identifying the
          educational needs of his fellow students in Cameroon to creating a
          platform that provides online resources, Kinlo's story is a powerful
          example of how one person can ignite significant change.
        </p>
      </section>

      {/* Listen Now Section */}
      <section className="mt-12">
        <div className="bg-surface-container p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4 text-on-surface">
            Listen to the Episode
          </h2>
          {playerShown ? (
            <iframe
              ref={focusPlayer}
              src={embedSrc}
              width="100%"
              height="352"
              title="KET Academy podcast episode on Spotify"
              allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              // The player runs its own scripts and may open Spotify in a new
              // tab, which is not sandboxed itself; it may not navigate this
              // page or submit forms.
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              className="mb-4 block max-w-full rounded-panel border-0"
            ></iframe>
          ) : (
            <button
              type="button"
              onClick={() => setPlayerShown(true)}
              className="mb-4 inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-[22px] py-3 text-left font-medium leading-tight text-on-accent transition-colors hover:bg-accent/90"
            >
              Play the episode on this page (loads Spotify)
            </button>
          )}
          <p>
            <ExternalLink href={directLink}>
              Open the episode on Spotify
            </ExternalLink>
          </p>
        </div>
      </section>
    </div>
  );
}
