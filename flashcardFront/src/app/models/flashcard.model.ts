export interface Flashcard {
   _id?: string; 
  title: string;
  question: string;
  answer: string;
  category?: string; // optionnel
}
