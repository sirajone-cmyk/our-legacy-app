import {FastForward,Mic,Pause,Play,Square,Volume2,X} from 'lucide-react';
import {useEffect,useRef,useState} from 'react';
import type {ReaderPage} from '../data/readerContent';
import {ARABIC_VOICE_PREF_KEY,buildPageText,DEVICE_DEFAULT,isKnownMaleVoice,narrationChunks,PREFER_MALE,readVoicePreference,resolveVoice,VOICE_PREF_KEY,voiceId} from '../lib/narration';
const SPEEDS=[0.75,1,1.25,1.5,2] as const;
type Playback='idle'|'playing'|'paused';
function restore(key:string){try{return readVoicePreference(localStorage,key);}catch{return PREFER_MALE;}}
export function ReadAloudBar({page,nightMode}:{page:ReaderPage;nightMode:boolean}){
 const [state,setState]=useState<Playback>('idle');const stateRef=useRef<Playback>('idle');
 const [speed,setSpeed]=useState<number>(1),[voices,setVoices]=useState<SpeechSynthesisVoice[]>([]);
 const [preference,setPreference]=useState(()=>restore(VOICE_PREF_KEY)),[arabicPreference,setArabicPreference]=useState(()=>restore(ARABIC_VOICE_PREF_KEY));
 const [pickerOpen,setPickerOpen]=useState(false),[notice,setNotice]=useState('');
 const barRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{const bar=barRef.current,app=bar?.closest<HTMLElement>('.book-reader-app');if(!bar||!app)return;const update=()=>app.style.setProperty('--reader-narration-height',bar.getBoundingClientRect().height+'px');update();const observer=new ResizeObserver(update);observer.observe(bar);return()=>{observer.disconnect();app.style.removeProperty('--reader-narration-height')}},[]);
 const buttonRef=useRef<HTMLButtonElement>(null),pickerRef=useRef<HTMLDivElement>(null),generation=useRef(0),utteranceRef=useRef<SpeechSynthesisUtterance|null>(null);
 const setPlayback=(next:Playback)=>{stateRef.current=next;setState(next)};
 const supported=typeof window!=='undefined'&&'speechSynthesis' in window;
 useEffect(()=>{if(!supported)return;const synth=window.speechSynthesis;const load=()=>setVoices([...synth.getVoices()].sort((a,b)=>a.lang.localeCompare(b.lang)||a.name.localeCompare(b.name)));load();synth.addEventListener('voiceschanged',load);return()=>synth.removeEventListener('voiceschanged',load)},[supported]);
 const stop=()=>{generation.current++;window.speechSynthesis?.cancel();utteranceRef.current=null;setPlayback('idle')};
 useEffect(()=>{stop();return()=>{generation.current++;window.speechSynthesis?.cancel()}},[page]);
 useEffect(()=>{if(pickerOpen)pickerRef.current?.querySelector<HTMLSelectElement>('select')?.focus()},[pickerOpen]);
 const closePicker=()=>{setPickerOpen(false);buttonRef.current?.focus()};
 const english=voices.filter(v=>/^en(?:-|_|$)/i.test(v.lang)),arabic=voices.filter(v=>/^ar(?:-|_|$)/i.test(v.lang));
 const selectedEnglish=resolveVoice(voices,preference) as SpeechSynthesisVoice|null;
 const selectedArabic=resolveVoice(voices,arabicPreference,'ar') as SpeechSynthesisVoice|null;
 const missingPreference=(pref:string,list:SpeechSynthesisVoice[])=>![PREFER_MALE,DEVICE_DEFAULT].includes(pref)&&!list.some(v=>voiceId(v)===pref||v.name===pref);
 const start=()=>{
  if(!supported)return;stop();setNotice('');const run=generation.current;
  const chunks=narrationChunks(buildPageText(page));const skipped=chunks.some(c=>c.language==='ar')&&!selectedArabic;
  const queue=chunks.filter(c=>c.language!=='ar'||selectedArabic);
  if(skipped)setNotice('Arabic passages were skipped because no matching Arabic voice is reported. The original Arabic remains on screen.');
  const next=(index:number)=>{if(run!==generation.current)return;const chunk=queue[index];if(!chunk){setPlayback('idle');return}const utterance=new SpeechSynthesisUtterance(chunk.text);const voice=chunk.language==='ar'?selectedArabic:selectedEnglish;if(voice)utterance.voice=voice;utterance.lang=voice?.lang??'en-US';utterance.rate=speed;utterance.pitch=1;utterance.volume=1;utterance.onstart=()=>{if(run===generation.current)setPlayback('playing')};utterance.onend=()=>next(index+1);utterance.onerror=event=>{if(run!==generation.current)return;setPlayback('idle');setNotice('Narration could not continue ('+event.error+'). Try another available voice or Device Default.')};utteranceRef.current=utterance;setPlayback('playing');window.speechSynthesis.speak(utterance)};
  next(0);
 };
 const startRef=useRef(start);startRef.current=start;
 useEffect(()=>{if(stateRef.current==='playing')startRef.current();else if(stateRef.current==='paused')stop()},[preference,arabicPreference,speed]);
 function choose(value:string,language:'en'|'ar'){if(language==='en')setPreference(value);else setArabicPreference(value);try{localStorage.setItem(language==='en'?VOICE_PREF_KEY:ARABIC_VOICE_PREF_KEY,value);setNotice('')}catch{setNotice('The voice choice applies now but could not be saved on this browser.')}}
 if(!supported)return null;
 const label=preference===PREFER_MALE?(selectedEnglish?.name??'Device Default'):preference===DEVICE_DEFAULT?'Device Default':selectedEnglish?.name??'Device Default';
 return <div ref={barRef} className={`book-read-aloud-bar${nightMode?' night':''}`}>
 {pickerOpen&&<div className="book-voice-picker" ref={pickerRef} role="region" aria-label="Narration settings" id="reader-narration-settings" onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();closePicker()}}}>
 <div className="book-voice-picker-header"><span>Choose narrator voice</span><button type="button" aria-label="Close voice picker" onClick={closePicker}><X size={16}/></button></div>
 <div className="book-voice-list book-narration-settings">
 <label>English narrator<select aria-label="English narrator voice" value={preference} onChange={event=>choose(event.target.value,'en')}>
 <option value={PREFER_MALE}>Prefer male when identified · otherwise Device Default</option><option value={DEVICE_DEFAULT}>Device Default</option>
 {missingPreference(preference,english)&&<option value={preference}>Saved voice unavailable · Device Default used</option>}
 {english.map(v=><option key={voiceId(v)} value={voiceId(v)}>{v.name} · {v.lang}{isKnownMaleVoice(v)?' · male profile':''}{v.localService?' · device':' · network service'}</option>)}
 </select></label>
 <label>Arabic passages<select aria-label="Arabic narration voice" value={arabicPreference} onChange={event=>choose(event.target.value,'ar')}><option value={PREFER_MALE}>Automatic · reported Arabic voice</option>{missingPreference(arabicPreference,arabic)&&<option value={arabicPreference}>Saved Arabic voice unavailable · Arabic skipped</option>}{arabic.map(v=><option key={voiceId(v)} value={voiceId(v)}>{v.name} · {v.lang}{v.localService?' · device':' · network service'}</option>)}</select></label>
 <p>{english.length} English and {arabic.length} Arabic voices reported by this browser.</p>
 {!arabic.length&&<p>No Arabic voice is currently reported. Arabic passages are skipped rather than sent to an English voice.</p>}
 <p>Voice gender is not supplied by the browser. Male preference uses explicit labels or recognised Microsoft profiles only. Listen before choosing; availability and pronunciation vary by device.</p>
 <p>Engine: browser Web Speech API. Device Default uses the device’s selected English voice. No pitch distortion is applied.</p>
 </div></div>}
 <div className="book-read-aloud-inner"><Mic size={15} className="book-read-aloud-icon" aria-hidden="true"/><span className="book-read-aloud-label">Read Aloud</span>
 <div className="book-read-aloud-controls">{state==='idle'?<button className="book-read-aloud-btn primary" type="button" aria-label="Play" onClick={start}><Play size={16}/><span>Play</span></button>:<><button className="book-read-aloud-btn" type="button" aria-label={state==='paused'?'Resume':'Pause'} onClick={()=>{if(state==='paused'){window.speechSynthesis.resume();setPlayback('playing')}else{window.speechSynthesis.pause();setPlayback('paused')}}}>{state==='paused'?<Play size={16}/>:<Pause size={16}/>}</button><button className="book-read-aloud-btn danger" type="button" aria-label="Stop" onClick={stop}><Square size={14}/></button></>}</div>
 <button className="book-read-aloud-speed" type="button" aria-label={`Speed ${speed}x — tap to change`} onClick={()=>setSpeed(SPEEDS[(SPEEDS.indexOf(speed as typeof SPEEDS[number])+1)%SPEEDS.length]!)}><FastForward size={13}/>{speed}×</button>
 <button ref={buttonRef} className={`book-read-aloud-voice-btn${pickerOpen?' active':''}`} type="button" aria-label="Choose narrator voice" aria-expanded={pickerOpen} aria-controls="reader-narration-settings" title={label} onClick={()=>setPickerOpen(open=>!open)}><Volume2 size={13}/><span className="book-read-aloud-voice-name">{label}</span></button>
 {state!=='idle'&&<span className="book-read-aloud-status">{state==='playing'?'Reading…':'Paused'}</span>}</div>
 {notice&&<p className="book-narration-notice" role="status">{notice}</p>}
 </div>;
}
