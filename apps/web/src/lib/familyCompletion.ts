/** Local family activity completion. Never writes reading position or bookmarks. */
export const FAMILY_COMPLETION_KEY = 'our_legacy_family_completion_v1';
type SessionCompletion = { questions: number[]; reflection: boolean };
export type FamilyCompletion = { sessions: Record<string, SessionCompletion>; error?: string };
type Storage = Pick<globalThis.Storage, 'getItem' | 'setItem'>;
type Limits = Record<string, number>;
const failed = (sessions: FamilyCompletion['sessions'], error: string): FamilyCompletion => ({ sessions, error });
export function readFamilyCompletion(storage: Storage, limits: Limits): FamilyCompletion {
  try {
    const raw = storage.getItem(FAMILY_COMPLETION_KEY);
    if (raw === null) return { sessions: {} };
    const saved = JSON.parse(raw);
    if (saved?.version !== 1 || !saved.sessions || typeof saved.sessions !== 'object' || Array.isArray(saved.sessions)) throw Error('Invalid store');
    const sessions: FamilyCompletion['sessions'] = {};
    for (const [id, value] of Object.entries(saved.sessions)) {
      if (!Object.hasOwn(limits, id)) throw Error('Unknown session');
      const item = value as SessionCompletion;
      if (!item || !Array.isArray(item.questions) || typeof item.reflection !== 'boolean' || item.questions.some(index => !Number.isSafeInteger(index) || index < 0 || index >= limits[id]!)) throw Error('Invalid activity');
      sessions[id] = { questions: [...new Set(item.questions)].sort((a,b)=>a-b), reflection: item.reflection };
    }
    return { sessions };
  } catch {
    return failed({}, 'Saved family discussion completion could not be read. Existing saved data has not been replaced.');
  }
}
export function updateFamilyCompletion(storage: Storage, limits: Limits, id: string, target: number | 'reflection', checked: boolean): FamilyCompletion {
  const previous = readFamilyCompletion(storage, limits);
  if (previous.error) return previous;
  if (!Object.hasOwn(limits, id) || (target !== 'reflection' && (!Number.isSafeInteger(target) || target < 0 || target >= limits[id]!))) return failed(previous.sessions, 'This family activity is unavailable.');
  const current = previous.sessions[id] ?? { questions: [], reflection: false };
  const next = target === 'reflection' ? { ...current, reflection: checked } : { ...current, questions: (checked ? [...new Set([...current.questions, target])] : current.questions.filter(index => index !== target)).sort((a,b)=>a-b) };
  const sessions = { ...previous.sessions, [id]: next };
  try {
    storage.setItem(FAMILY_COMPLETION_KEY, JSON.stringify({ version: 1, sessions }));
    return { sessions };
  } catch {
    return failed(previous.sessions, 'Family discussion completion could not be saved. The change was not saved; please try again.');
  }
}
