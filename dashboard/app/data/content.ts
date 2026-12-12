import type { Chapter, Subsection } from "./types";
import { chaptersTerritorio } from "./chapters-territorio";
import { chaptersAgua } from "./chapters-agua";
import { chaptersEnergia } from "./chapters-energia";

export const CHAPTERS: Chapter[] = [
  ...chaptersTerritorio,
  ...chaptersAgua,
  ...chaptersEnergia,
].sort((a, b) => a.n.localeCompare(b.n));

export interface LocatedSubsection {
  chapter: Chapter;
  sub: Subsection;
  chapterIdx: number;
  subIdx: number;
}

export const FLAT: LocatedSubsection[] = CHAPTERS.flatMap((chapter, chapterIdx) =>
  chapter.subsections.map((sub, subIdx) => ({ chapter, sub, chapterIdx, subIdx })),
);

export const STATS = {
  chapters: CHAPTERS.length,
  subsections: FLAT.length,
  dataRows: FLAT.reduce((n, item) => n + item.sub.data.length, 0),
  highlights: FLAT.reduce((n, item) => n + item.sub.highlights.length, 0),
  impacts: FLAT.reduce(
    (n, item) => n + item.sub.impacts.pos.length + item.sub.impacts.neg.length,
    0,
  ),
  figures: new Set(FLAT.map((item) => item.sub.figure)).size,
};
