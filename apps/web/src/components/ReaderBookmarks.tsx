import { Bookmark as BookmarkIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ReaderLesson } from '../data/readerContent';
import { readBookmarks, toggleBookmark, removeBookmark, resolveBookmark, pageAnchor, type BookmarkResult } from '../lib/bookmarks';
const browserStore = { getItem: (key:string) => window.localStorage.getItem(key), setItem: (key:string,value:string) => window.localStorage.setItem(key,value) };
const CHANGED='our-legacy-bookmarks-changed';
export function ReaderBookmarks({ lesson, pageIndex, onJump }: { lesson: ReaderLesson; pageIndex: number; onJump: (index:number)=>void }) {
 const [data,setData]=useState<BookmarkResult>(()=>readBookmarks(browserStore));const [message,setMessage]=useState('');const dialog=useRef<HTMLDialogElement>(null);const opener=useRef<HTMLButtonElement>(null);
 useEffect(()=>{const refresh=()=>setData(readBookmarks(browserStore));window.addEventListener('storage',refresh);window.addEventListener(CHANGED,refresh);return()=>{window.removeEventListener('storage',refresh);window.removeEventListener(CHANGED,refresh);};},[]);
 const current=lesson.pages[pageIndex];const saved=!!current&&data.items.some(b=>b.lessonId===lesson.id&&b.anchor===pageAnchor(current));
 const update=(result:BookmarkResult,success:string)=>{setData(result);setMessage(result.error??success);if(!result.error)window.dispatchEvent(new Event(CHANGED));};
 return <><button ref={opener} type="button" aria-label="Open bookmarks" onClick={()=>{setMessage('');setData(readBookmarks(browserStore));dialog.current?.showModal();}}><BookmarkIcon size={19} fill={saved?'currentColor':'none'} /></button>
 <dialog ref={dialog} className="reading-bookmarks" aria-labelledby="bookmark-title" onClose={()=>opener.current?.focus()} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
 <header><h2 id="bookmark-title">Bookmarks</h2><button type="button" onClick={()=>dialog.current?.close()} aria-label="Close bookmarks">Close</button></header>
 <p>Saved on this browser. Bookmarks are separate from your current reading position.</p>
 <button type="button" disabled={!!data.error} onClick={()=>update(toggleBookmark(browserStore,lesson,pageIndex),saved?'Bookmark removed.':'Bookmark saved.')} aria-pressed={saved}>{saved?'Remove bookmark for this page':'Save bookmark for this page'}</button>
 <p role="status">{data.error||message}</p>
 {!data.error&&!data.items.filter(b=>b.lessonId===lesson.id).length&&<p>No bookmarks for this book yet.</p>}
 <ul>{data.items.filter(b=>b.lessonId===lesson.id).map(item=>{const index=resolveBookmark(item,lesson);return <li key={item.id}><button type="button" disabled={index===null} onClick={()=>{if(index!==null){onJump(index);dialog.current?.close();}}}>{item.label}{index===null?' — page unavailable':''}</button><button type="button" aria-label={`Delete bookmark: ${item.label}`} onClick={()=>update(removeBookmark(browserStore,item.id),'Bookmark removed.')}>Delete</button></li>})}</ul>
 </dialog></>;
}
