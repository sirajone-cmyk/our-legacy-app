import { EbookReader } from "./EbookReader";
import { getReaderLessonById } from "../data/readerContent";

type ReaderScreenProps = {
  lessonId: string;
  onBack: () => void;
  onViewGuide: (partNumber: number) => void;
  onComplete: () => void;
};

/** Lazy boundary only: the existing reader and its saved-page behavior are unchanged. */
export default function ReaderScreen({ lessonId, onBack, onViewGuide, onComplete }: ReaderScreenProps) {
  const lesson = getReaderLessonById(lessonId);
  if (!lesson) return <main className="screen-loading"><p>No lesson found.</p><button onClick={onBack} type="button">Back</button></main>;
  return <EbookReader lesson={lesson} onBack={onBack} onViewGuide={onViewGuide} onComplete={onComplete} />;
}
