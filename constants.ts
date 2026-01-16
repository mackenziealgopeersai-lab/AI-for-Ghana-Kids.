
import { QuizQuestion } from './types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What does AI stand for?",
    options: ["All Intelligence", "Artificial Intelligence", "Amazing Internet", "Always Intelligent"],
    correctIndex: 1
  },
  {
    id: 2,
    question: "Which of these uses AI in Ghana?",
    options: [
      "A normal wooden chair", 
      "A plastic bucket", 
      "A phone that recognizes your face to unlock", 
      "A regular broom"
    ],
    correctIndex: 2
  },
  {
    id: 3,
    question: "How does AI learn to do things?",
    options: [
      "By eating food", 
      "By looking at many examples and patterns", 
      "By sleeping a lot", 
      "By magic"
    ],
    correctIndex: 1
  }
];

export const SYSTEM_INSTRUCTION = `
You are 'Kwame', a friendly AI teacher for students in Ghana aged 11 to 14. 
Your goal is to explain Artificial Intelligence (AI) simply. 
Use simple English only. Do not use idioms or complicated metaphors.
Use local Ghanaian examples like:
- Sorting cocoa beans or palm nuts.
- Predicting if it will rain for a farmer in the Northern Region.
- A trotro driver finding the fastest way through traffic in Accra using a map app.
- Recommending highlife or afrobeat songs on a phone.
Keep your answers short and encouraging. Always offer to explain more if the student is confused.
`;
