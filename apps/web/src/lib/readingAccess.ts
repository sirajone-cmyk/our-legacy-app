import { getReaderLessonById } from '../data/readerContent';
import type { ReaderLesson } from '../data/readerContent';
export type FamilySession = { id:string; title:string; partNumber:number; indices:number[] };
export function familySessions(lesson: ReaderLesson): FamilySession[] {
 const starts=lesson.pages.flatMap((p,index)=>p.kind==='part-divider'?[{index,title:p.title,partNumber:Number(p.subtitle.match(/\d+/)?.[0])}]:[]);
 return starts.map((s,i)=>({...s,id:lesson.id+':'+s.partNumber,indices:lesson.pages.flatMap((p,index)=>index>=s.index&&index<(starts[i+1]?.index??lesson.pages.length)&&p.kind!=='cover'&&p.kind!=='milestone-card'?[index]:[])})).filter(s=>Number.isFinite(s.partNumber)&&s.indices.length>0);
}
export function canReadChapter(lessonKey:string|undefined,index:number|undefined): boolean {if(!lessonKey||index===undefined||!Number.isSafeInteger(index)||index<0)return false;return !!getReaderLessonById(lessonKey)?.pages[index];}
