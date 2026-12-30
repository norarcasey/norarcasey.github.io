import React, { useState } from "react";
import { MineSweeper, Difficulty } from "@norarcasey/mine-sweeper";

import { ExternalLink } from "../components/ExternalLink";
import { NpmBadge } from "../components/NpmBadge";
import {
  ProjectShowcase,
  ShowcaseDetails,
  ShowcaseGame,
  ShowcaseHeader,
  ShowcaseSummary,
} from "../components/ProjectShowcase";
import { StackFacts } from "../components/StackFacts";
import { useRouteMeta } from "../hooks/usePageMeta";

/** The iPhone app, released 5 Nov 2026 (MINE/MINE-22). */
const APP_STORE_URL =
  "https://apps.apple.com/app/noras-mine-sweeper/id6824740774";

export function MineSweeperPage(): React.ReactElement {
  useRouteMeta("/mine-sweeper");

  const [difficulty, setDifficulty] = useState(Difficulty.Beginner);

  // The board paints its own grey but takes its ink from the page, so the ink
  // is pinned to the dark end of the ramp, which does not change with the
  // scheme. The difficulty radios sit on the page and follow it.
  const boardInk = "text-[var(--ink-950)]";

  const board = (
    <div className="flex flex-col items-center gap-4">
      <div className="copy hidden gap-4 md:flex">
        <input
          type="radio"
          id="beginner"
          name="difficulty"
          value={Difficulty.Beginner}
          checked={difficulty === Difficulty.Beginner}
          onChange={() => setDifficulty(Difficulty.Beginner)}
        />
        <label htmlFor="beginner">Beginner</label>

        <input
          type="radio"
          id="intermediate"
          name="difficulty"
          value={Difficulty.Intermediate}
          checked={difficulty === Difficulty.Intermediate}
          onChange={() => setDifficulty(Difficulty.Intermediate)}
        />
        <label htmlFor="intermediate">Intermediate</label>

        <input
          type="radio"
          id="expert"
          name="difficulty"
          value={Difficulty.Expert}
          checked={difficulty === Difficulty.Expert}
          onChange={() => setDifficulty(Difficulty.Expert)}
        />
        <label htmlFor="expert">Expert</label>
      </div>

      {/* Desktop: the selected difficulty (keyed renders force a fresh board) */}
      <div className={`hidden md:block ${boardInk}`}>
        {difficulty === Difficulty.Beginner && (
          <MineSweeper difficulty={difficulty} />
        )}
        {difficulty === Difficulty.Intermediate && (
          <MineSweeper difficulty={difficulty} />
        )}
        {difficulty === Difficulty.Expert && (
          <MineSweeper difficulty={difficulty} />
        )}
      </div>

      {/* Phone: Beginner only, since the larger boards do not fit. The board
          is 290px, but the package's 20px side margins make it 330 and the
          page scrolled sideways at 320 (CASEY-22). Important, because the
          package's stylesheet is in no layer and beats a plain utility. */}
      <div className={`md:hidden [&>.game]:mx-0! ${boardInk}`}>
        <MineSweeper difficulty={Difficulty.Beginner} />
      </div>
    </div>
  );

  return (
    <ProjectShowcase>
      <ShowcaseHeader title="Mine Sweeper" />

      <ShowcaseSummary>
        <NpmBadge npmPackage="@norarcasey/mine-sweeper" title="Mine Sweeper" />
        <p className="copy">
          Mine Sweeper started as a whiteboard prompt in a 2018 interview:
          "build the popular Windows game Mine Sweeper." The interview was over
          in an hour, but the problem stuck with me, so I went home and actually
          built it in React and Redux.
        </p>
        <p className="copy">
          That first version was bare bones, just the beginner level. I kept
          coming back to it over the years, extending it into the
          multi-difficulty game you can play here and packaging it as a reusable
          library along the way.
        </p>
        <p className="copy">
          It is also an iPhone app.{" "}
          <ExternalLink url={APP_STORE_URL} label="Nora's Mine Sweeper" /> is a
          native SwiftUI rewrite with the same rules as the component here. It
          adds a Flag mode, an Expert board turned on its side to fit an upright
          phone, VoiceOver support and haptics. It has no ads, no tracking and
          makes no network requests. It was released on the App Store in
          November 2026.
        </p>
        <p className="copy text-text font-semibold">
          If you don't see the level selector try a larger screen size.
          Currently only Beginner is enabled in small screen sizes. On a phone,
          the App Store version plays every level.
        </p>
        <p className="copy">
          It's published as a React component on npm, dropped straight into this
          page. Grab it from{" "}
          <ExternalLink
            url="https://www.npmjs.com/package/@norarcasey/mine-sweeper"
            label="npm"
          />
          , and the source is on{" "}
          <ExternalLink
            url="https://github.com/norarcasey/mine-sweeper"
            label="Github"
          />
          . I am still actively developing features for Mine Sweeper.
        </p>
      </ShowcaseSummary>

      {/* The board grows with difficulty, so the column is sized by content. */}
      <ShowcaseGame width="fit-content" lightGround={false}>
        {board}
      </ShowcaseGame>

      <ShowcaseDetails>
        <StackFacts
          facts={[
            {
              label: "Game core",
              value:
                "Board and scoreboard state live in React context, with generation, the cascading reveal of empty cells, flagging, and win/loss detection factored into helpers beside it so the components stay presentational. Difficulty is a single prop that drives board size and mine count.",
            },
            {
              label: "Documented",
              value:
                "Storybook drives the component in isolation across difficulties and board states, and serves as the reference for anyone installing it.",
            },
            {
              label: "Tested",
              value:
                "Vitest and React Testing Library with coverage reporting, run by GitHub Actions on every push and pull request alongside lint and a typecheck.",
            },
            {
              label: "Released",
              value:
                "Published to npm behind a prepublishOnly gate that runs lint, typecheck, tests, and the library build, so a broken build cannot reach the registry.",
            },
            {
              label: "On iPhone",
              value:
                "A native SwiftUI rewrite, not a web view. The rules exist twice, in TypeScript and in Swift, and the TypeScript copy is the reference: each Swift test names the component test it mirrors. Signed with automatic signing, shipped through TestFlight, and released on the App Store.",
            },
            {
              label: "Running here",
              value:
                "This site installs the package from npm and renders it on this page, so what you are playing is the published artifact.",
            },
          ]}
        />
      </ShowcaseDetails>
    </ProjectShowcase>
  );
}
