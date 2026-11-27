import { useEffect, useState, type CSSProperties } from 'react';
import { getReaderLessonById } from '../../data/readerContent';
import { getLessonEnrichment } from '../../data/lessonEnrichmentData';
import { readFamilyCompletion, updateFamilyCompletion, type FamilyCompletion } from '../../lib/familyCompletion';
import { familySessions } from '../../lib/readingAccess';
import { ReaderPageView } from '../EbookReader';
const KEY='our_legacy_family_session_v1';
const lesson=getReaderLessonById('sirah_journey');
const sessions=lesson?familySessions(lesson):[];
type FamilyState={sessionId:string;offset:number;scale:number;activity:'read'|'discuss'};
const completionLimits=Object.fromEntries(sessions.map(session=>[session.id,getLessonEnrichment(lesson!.id,session.partNumber)?.familyDiscussion.length??0]));
function restoreCompletion():FamilyCompletion {try{return readFamilyCompletion(localStorage,completionLimits);}catch{return {sessions:{},error:'Family discussion completion cannot be saved on this browser.'};}}
function restore():FamilyState {const fallback={sessionId:sessions[0]?.id??'',offset:0,scale:1.2,activity:'read' as const};try{const saved=JSON.parse(localStorage.getItem(KEY)??'null');const session=sessions.find(s=>s.id===saved?.sessionId);if(!session)return fallback;return {sessionId:session.id,offset:Number.isSafeInteger(saved.offset)?Math.max(0,Math.min(saved.offset,session.indices.length-1)):0,scale:[1,1.2,1.4].includes(saved.scale)?saved.scale:1.2,activity:saved.activity==='discuss'?'discuss':'read'};}catch{return fallback;}}
export default function FamilyMode({onOpenReader}:{onOpenReader:(lessonId:string,index:number)=>void}) {
 const [state,setState]=useState<FamilyState>(restore);const tab=state.activity;const setTab=(activity:'read'|'discuss')=>setState(current=>({...current,activity}));const [completion,setCompletion]=useState<FamilyCompletion>(restoreCompletion);const [notice,setNotice]=useState('');
 const session=sessions.find(s=>s.id===state.sessionId)??sessions[0];
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(state));setNotice('');}catch{setNotice('Family-session progress cannot be saved on this browser. You can continue reading.');}},[state]);
 if(!lesson||!session)return <main className="family-page"><h1>Family learning</h1><p>No available lessons were found.</p></main>;
 const completed=completion.sessions[session.id]??{questions:[],reflection:false};
 const completedCount=completed.questions.length+Number(completed.reflection);
 const markCompleted=(target:number|'reflection',checked:boolean)=>{try{setCompletion(updateFamilyCompletion(localStorage,completionLimits,session.id,target,checked));}catch{setCompletion(current=>({...current,error:'Family discussion completion cannot be saved on this browser.'}));}};
 const index=session.indices[state.offset]??session.indices[0]??0;const page=lesson.pages[index]!;const companion=getLessonEnrichment(lesson.id,session.partNumber);
 return <main className="family-page" id="main-content">
 <p className="family-kicker">Read together · reflect together</p><h1>Family learning</h1><p>Choose an existing lesson, read it together, then use its companion discussion prompts. Family-session position is saved separately from individual reading.</p>
 <div className="family-controls"><label>Lesson<select aria-label="Lesson" value={session.id} onChange={e=>{setState({...state,sessionId:e.target.value,offset:0,activity:'read'});}}>{sessions.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
 <label>Text size<select aria-label="Text size" value={state.scale} onChange={e=>setState({...state,scale:Number(e.target.value)})}><option value={1}>Standard</option><option value={1.2}>Large</option><option value={1.4}>Extra large</option></select></label></div>
 <p role="status">{notice||completion.error}</p><div role="tablist" aria-label="Family learning activity" onKeyDown={event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?'read':event.key==='End'?'discuss':tab==='read'?'discuss':'read';setTab(next);event.currentTarget.querySelector<HTMLButtonElement>(next==='read'?'#family-read-tab':'#family-discuss-tab')?.focus();}}}><button type="button" role="tab" aria-selected={tab==='read'} id="family-read-tab" aria-controls="family-read-panel" onClick={()=>setTab('read')}>Read together</button><button type="button" role="tab" aria-selected={tab==='discuss'} id="family-discuss-tab" aria-controls="family-discuss-panel" onClick={()=>setTab('discuss')}>Discuss and review</button></div>
 {tab==='read'?<section id="family-read-panel" role="tabpanel" aria-labelledby="family-read-tab"><h2>{session.title}</h2><p>Page {state.offset+1} of {session.indices.length} in this session</p>
 <div className="family-reading book-reader-app" style={{'--book-font-scale':state.scale} as CSSProperties}><ReaderPageView page={page} onBegin={()=>setState({...state,offset:Math.min(state.offset+1,session.indices.length-1)})} hasGuide={false}/></div>
 <div className="family-page-navigation"><button type="button" disabled={state.offset===0} onClick={()=>setState({...state,offset:state.offset-1})}>Previous reading page</button><button type="button" disabled={state.offset===session.indices.length-1} onClick={()=>setState({...state,offset:state.offset+1})}>Next reading page</button></div>
 {state.offset===session.indices.length-1&&<button type="button" onClick={()=>setTab('discuss')}>Discuss this lesson</button>}
 <button type="button" onClick={()=>onOpenReader(lesson.id,index)}>Open this page in individual reader</button></section>
 :<section id="family-discuss-panel" role="tabpanel" aria-labelledby="family-discuss-tab"><h2>Discuss {session.title}</h2>{companion?<>
 <p className="family-source-note">Prompts and review answers below are reproduced from this lesson’s existing companion.</p><p className="family-completion-summary" role="status">{completedCount} of {companion.familyDiscussion.length+1} discussion and reflection activities completed. Saved on this browser separately from reading progress and bookmarks.</p><h3>Family discussion</h3><ol>{companion.familyDiscussion.map((item,i)=><li key={i}><p>{item.question}</p><label className="family-completion-control"><input type="checkbox" checked={completed.questions.includes(i)} onChange={event=>markCompleted(i,event.target.checked)} aria-label={`Discussion question ${i+1} completed`}/><span>Question completed</span></label>{item.hint&&<details><summary>Facilitator hint</summary><p>{item.hint}</p></details>}</li>)}</ol>
 <h3>Family application</h3><p>{companion.familyApplication}</p><label className="family-completion-control"><input type="checkbox" checked={completed.reflection} onChange={event=>markCompleted('reflection',event.target.checked)} aria-label="Reflection completed"/><span>Reflection completed</span></label><p className="family-source-note">Uncheck an activity to undo completion.</p><h3>Quick review</h3>{companion.quickReview.map((item,i)=><details key={i}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
 <h3>Source notes</h3>{companion.authenticationNotes.map((item,i)=><details key={i}><summary>{item.claim}</summary><p>{item.explanation}</p><ul>{item.sources.map(source=><li key={source}>{source}</li>)}</ul></details>)}</>:<p>No companion discussion is available for this lesson. No substitute prompts have been generated.</p>}</section>}
 </main>;
}
