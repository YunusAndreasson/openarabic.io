// The snapshot's tables, with the columns `scripts/ship/fetch.mjs` reads. Nullable where the app's database is.
export interface Named {
  id: number;
  name: string;
}
export interface Article {
  id: number;
  title: string;
  summary: string;
  author_id: number;
  category_id: number;
  book: string | null;
  content_hash: string;
  created_at: string;
  difficulty_level: number;
  image_url: string;
  audio_url: string;
  audio_url_bilingual: string | null;
  published: boolean;
}
export interface Sentence {
  id: number;
  arabic: string;
  english: string;
  article_id: number;
  position: number;
  audio_url: string;
  audio_url_bilingual: string;
  audio_url_english: string;
  arabic_repeat: boolean | null;
  english_repeat: boolean | null;
}
export interface Word {
  id: number;
  word_form: string;
  english: string;
  grammar_note: string | null;
  sentence_id: number;
  root_id: number;
  word_type_id: number;
  position: number;
  difficulty_level: number;
  audio_url: string | null;
}
/** A dictionary entry. */
export interface Root {
  id: number;
  letters: string;
  meaning: string;
  audio_url: string;
  audio_url_en: string;
}
export interface Snapshot {
  hash: string;
  rating: { store: string; average: number } | null;
  tables: { categories: Named[]; authors: Named[]; articles: Article[]; article_sentences: Sentence[]; sentence_words: Word[]; roots: Root[] };
}
/** What `src/integrations/generated.mjs` writes for the Worker. An id is a key wherever the value is a page's slug or successor. */
export interface WorkerData {
  words: [id: number, letters: string, meaning: string][];
  movedWords: Record<string, number>;
  articles: Record<string, string>;
  authors: Record<string, string>;
  emptyAuthors: number[];
  categories: Record<string, string>;
}
