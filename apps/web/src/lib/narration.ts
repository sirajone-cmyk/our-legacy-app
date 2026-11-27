import type {ReaderPage} from '../data/readerContent';
export const VOICE_PREF_KEY='our_legacy_tts_voice';
export const ARABIC_VOICE_PREF_KEY='our_legacy_tts_arabic_voice';
export const PREFER_MALE='@prefer-male', DEVICE_DEFAULT='@device-default';
export type VoiceInfo=Pick<SpeechSynthesisVoice,'name'|'lang'|'voiceURI'|'default'|'localService'>;
export function voiceId(voice:VoiceInfo):string{return 'voice:'+encodeURIComponent(JSON.stringify([voice.voiceURI,voice.lang,voice.name]));}
// The API has no gender field. Recognise only explicit labels or documented Microsoft profiles.
// Microsoft Support: Appendix A supported languages/voices; Azure Speech language support.
export function isKnownMaleVoice(voice:VoiceInfo):boolean{return /^en(?:-|$)/i.test(voice.lang)&&(/\bmale\b/i.test(voice.name)||(/microsoft/i.test(voice.name+' '+voice.voiceURI)&&/\b(David|Mark|Guy|Davis)\b/i.test(voice.name)));}
export function resolveVoice(voices:readonly VoiceInfo[],preference:string,language='en'):VoiceInfo|null {
 const matching=voices.filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===language);
 if(preference===DEVICE_DEFAULT)return null;
 if(preference&&preference!==PREFER_MALE){return matching.find(v=>voiceId(v)===preference||v.name===preference)??null;}
 return (language==='en'?matching.find(isKnownMaleVoice):undefined)??(language==='ar'?(matching.find(v=>v.default)??matching[0]):undefined)??null;
}
export function readVoicePreference(storage:Pick<Storage,'getItem'>,key=VOICE_PREF_KEY):string {try{return storage.getItem(key)||PREFER_MALE;}catch{return PREFER_MALE;}}
export function narrationChunks(text:string):{text:string;language:'en'|'ar'}[]{const arabic='[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]';return text.split(new RegExp('('+arabic+'+(?:[\\s،؛؟]*'+arabic+'+)*)','u')).filter(part=>part.trim()).map(part=>({text:part,language:new RegExp(arabic,'u').test(part)?'ar':'en'}));}
export function buildPageText(page: ReaderPage): string {
  if (page.kind === "cover") {
    return `${page.title}. ${page.lessonTitle}.`;
  }
  if (page.kind === "part-divider") {
    return `${page.title}. ${page.subtitle}. ${page.description.join(" ")}`;
  }
  if (page.kind === "reflection") {
    const qs = page.questions.map((q, i) => `Question ${i + 1}. ${q}`).join(" ");
    return `Reflection. ${qs} Action point. ${page.actionPoint}`;
  }
  if (page.kind === "closing") {
    const preview = page.nextLessonPreview ? ` Coming next. ${page.nextLessonPreview}` : "";
    return `Closing. ${page.paragraphs.join(" ")} Duaa. ${page.duaTranslation}${preview}`;
  }
  if (page.kind === "completion") {
    return `${page.title}. ${page.paragraphs.join(" ")} ${page.duaTranslation} Coming next. ${page.nextLessonPreview}`;
  }
  if (page.kind === "milestone-card") {
    const bodyText = page.body.join(" ");
    const quotationText = page.quotation ? page.quotation.lines.join(" ") : "";
    return [page.heading, page.subheading, bodyText, quotationText].filter(Boolean).join(" ");
  }
  // segment
  const parts: string[] = [page.chapterTitle, ".", page.hadith.arabic, page.hadith.translation];
  parts.push(...page.explanation);
  for (const section of page.sections) {
    if (section.heading) parts.push(section.heading, ".");
    if (section.text) parts.push(...section.text);
    if(section.sacredText)parts.push(section.sacredText.arabic,section.sacredText.translation);
  }
  if (page.reflection) parts.push(page.reflection as string);
  return parts.join(" ");
}
