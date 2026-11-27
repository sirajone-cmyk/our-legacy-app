import { getReaderLessonById } from '../data/readerContent';
/** Resolve legacy chapter offsets against the actual installed lesson boundaries. */
export function resolveChapterPage(lessonKey: string | undefined, chapter: { number:number; pageIndex?:number }): number | undefined {
 if(!lessonKey||chapter.pageIndex===undefined)return undefined;
 const lesson=getReaderLessonById(lessonKey);if(!lesson)return undefined;
 const dividers=lesson.pages.flatMap((page,index)=>page.kind==='part-divider'?[index]:[]);
 if(dividers.length){if(chapter.number===1&&lesson.pages[0]?.kind==='cover')return 0;return dividers[chapter.number-1];}
 return Number.isSafeInteger(chapter.pageIndex)&&chapter.pageIndex>=0&&lesson.pages[chapter.pageIndex]?chapter.pageIndex:undefined;
}
