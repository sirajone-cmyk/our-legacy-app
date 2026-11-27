import { LessonGuide } from "./LessonGuide";
import { getLessonEnrichment } from "../data/lessonEnrichmentData";

type GuideScreenProps = { lessonId: string; partNumber: number; onBack: () => void };

/** Keep companion data off the welcome-page download without changing lesson content. */
export default function GuideScreen({ lessonId, partNumber, onBack }: GuideScreenProps) {
  const enrichment = getLessonEnrichment(lessonId, partNumber);
  if (!enrichment) return <main className="screen-loading"><p>No companion found for this lesson.</p><button onClick={onBack} type="button">Back to Lesson</button></main>;
  return <LessonGuide enrichment={enrichment} onBack={onBack} />;
}
