import {materi} from './materi';
export const chapters = materi.map(bab => bab.chapter);
export const topik = materi.flatMap((bab, chapterIndex) => bab.sections.map((section, sectionIndex) => ({
  ...section,
  id: `materi-${chapterIndex + 1}-${sectionIndex + 1}`,
  chapter: bab.chapter,
  chapterIntro: bab.intro,
  caution: bab.caution,
  explore: bab.explore,
})));
