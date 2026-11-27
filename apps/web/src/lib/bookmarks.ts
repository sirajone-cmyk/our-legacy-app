import type { ReaderLesson, ReaderPage } from '../data/readerContent';
export const BOOKMARK_KEY = 'our_legacy_bookmarks_v1';
export type Bookmark = { id: string; lessonId: string; pageIndex: number; anchor: string; label: string; createdAt: string };
type Store = Pick<Storage, 'getItem' | 'setItem'>;
export type BookmarkResult = { items: Bookmark[]; error?: string };
export function pageAnchor(page: ReaderPage): string { const text=JSON.stringify(page); let hash=2166136261; for(let i=0;i<text.length;i++) hash=Math.imul(hash^text.charCodeAt(i),16777619); return `${page.kind}:${text.length}:${(hash>>>0).toString(16)}`; }
export function bookmarkLabel(page: ReaderPage, index: number): string {
  if(page.kind==='cover') return page.lessonTitle;
  if(page.kind==='segment') return page.chapterTitle+' — '+page.heading;
  if(page.kind==='part-divider') return page.title;
  if(page.kind==='milestone-card') return page.heading;
  return `${page.kind==='reflection'?'Reflection':page.kind==='closing'?'Closing':'Completion'} · page ${index+1}`;
}
function valid(value: unknown): value is Bookmark { const r=value as Bookmark; return !!r && typeof r.id==='string' && typeof r.lessonId==='string' && Number.isSafeInteger(r.pageIndex)&&r.pageIndex>=0&&typeof r.anchor==='string'&&typeof r.label==='string'&&typeof r.createdAt==='string'&&Number.isFinite(Date.parse(r.createdAt)); }
export function readBookmarks(store: Store): BookmarkResult {
 try { const text=store.getItem(BOOKMARK_KEY);if(!text)return {items:[]};const data=JSON.parse(text);if(data.version!==1||!Array.isArray(data.items)||!data.items.every(valid))throw Error('Invalid bookmarks');return {items:data.items}; }
 catch { return {items:[],error:'Saved bookmarks could not be read. Existing data has been left unchanged.'}; }
}
export function resolveBookmark(bookmark: Bookmark, lesson: ReaderLesson): number | null {
 if(bookmark.lessonId!==lesson.id)return null;
 if(lesson.pages[bookmark.pageIndex]&&pageAnchor(lesson.pages[bookmark.pageIndex]!)===bookmark.anchor)return bookmark.pageIndex;
 const matches=lesson.pages.flatMap((page,index)=>pageAnchor(page)===bookmark.anchor?[index]:[]);return matches.length===1?(matches[0]??null):null;
}
export function toggleBookmark(store: Store, lesson: ReaderLesson, index: number): BookmarkResult {
 const current=readBookmarks(store);if(current.error)return current;
 const page=lesson.pages[index];if(!page||!Number.isSafeInteger(index)||index<0)return {...current,error:'This reading page is not available.'};
 const anchor=pageAnchor(page),id=lesson.id+':'+anchor;const exists=current.items.some(b=>b.id===id);const items=exists?current.items.filter(b=>b.id!==id):[{id,lessonId:lesson.id,pageIndex:index,anchor,label:bookmarkLabel(page,index),createdAt:new Date().toISOString()},...current.items];
 return save(store,items,current.items);
}
export function removeBookmark(store: Store,id: string): BookmarkResult {const current=readBookmarks(store);return current.error?current:save(store,current.items.filter(b=>b.id!==id),current.items);}
function save(store: Store,items: Bookmark[],previous: Bookmark[]): BookmarkResult {try{store.setItem(BOOKMARK_KEY,JSON.stringify({version:1,items}));return {items};}catch{return {items:previous,error:'The bookmark could not be saved on this device. Reading progress has not been changed.'};}}
