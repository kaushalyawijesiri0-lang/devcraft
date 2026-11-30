import { Course, Lesson, Puzzle, UserProgress, VerificationResponse } from '../types/theoryDojo';

const API_BASE = import.meta.env.VITE_THEORY_DOJO_API || 'http://localhost:5001/api';

// Fallback seed lessons in case backend is offline during early local development
const FALLBACK_LESSONS: Lesson[] = [
  {
    lessonId: 1,
    courseId: 'react-fundamentals',
    title: 'Introduction to React',
    minutes: 2,
    order: 1,
    video: {
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      durationSeconds: 15,
      markers: [
        { time: 0, label: 'Overview' },
        { time: 5, label: 'Declarative UI' },
        { time: 10, label: 'Virtual DOM' },
      ],
    },
    sections: [
      {
        sectionId: 'intro-react',
        title: 'What is React?',
        body: 'React is a declarative, component-based JavaScript library for building interactive user interfaces. It lets you compose complex UIs from small, isolated pieces of code called components.',
        label: 'Concept',
        code: '// Declarative UI in React\nfunction Welcome() {\n  return <h1>Welcome to DevCraft Theory Dojo!</h1>;\n}',
      },
    ],
  },
  {
    lessonId: 2,
    courseId: 'react-fundamentals',
    title: 'JSX Basics & Syntax',
    minutes: 3,
    order: 2,
    video: {
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      durationSeconds: 15,
      markers: [
        { time: 0, label: 'JSX Syntax' },
        { time: 7, label: 'Embedding Expressions' },
      ],
    },
    sections: [
      {
        sectionId: 'jsx-syntax',
        title: 'JavaScript XML',
        body: 'JSX allows you to write HTML elements in JavaScript and place them in the DOM without using createElement(). Inside JSX, you can embed any JavaScript expression within curly braces.',
        label: 'JSX.js',
        code: 'const name = "Kaushalya";\nconst element = <h1 className="greeting">Hello, {name}!</h1>;',
      },
    ],
  },
  {
    lessonId: 3,
    courseId: 'react-fundamentals',
    title: 'Your First Component',
    minutes: 4,
    order: 3,
    video: {
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      durationSeconds: 60,
      markers: [
        { time: 0, label: 'Function Anatomy' },
        { time: 25, label: 'Exporting Components' },
      ],
    },
    sections: [
      {
        sectionId: 'first-comp',
        title: 'Functional Components',
        body: 'React components are regular JavaScript functions that return JSX markup. Always capitalize component names so React recognizes them as custom elements rather than regular HTML tags.',
        label: 'Button.jsx',
        code: 'export default function PrimaryButton() {\n  return (\n    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">\n      Click Me\n    </button>\n  );\n}',
      },
    ],
  },
  {
    lessonId: 4,
    courseId: 'react-fundamentals',
    title: 'Components & Props',
    minutes: 8,
    order: 4,
    video: {
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
      durationSeconds: 15,
      markers: [
        { time: 0, label: 'What are props?' },
        { time: 5, label: 'Passing objects' },
        { time: 10, label: 'Composition' },
      ],
    },
    sections: [
      {
        sectionId: 'what-are-props',
        title: 'What are props?',
        body: 'Props pass read-only data from parent components to child components. They allow components to be dynamic and reusable across different pages.',
        label: 'Greeting.jsx',
        code: 'function Greeting({ name }) {\n  return <h2>Hello, {name}!</h2>;\n}\n\n// Usage in Parent\n<Greeting name="Kaushalya" />',
      },
      {
        sectionId: 'composition',
        title: 'Component Composition',
        body: 'Combine multiple smaller components to build full application layouts with clear separation of concerns.',
        label: 'App.jsx',
        code: 'function App() {\n  return (\n    <main className="p-6">\n      <Greeting name="DevCraft Explorer" />\n    </main>\n  );\n}',
      },
    ],
  },
  {
    lessonId: 5,
    courseId: 'react-fundamentals',
    title: 'State & Event Handling',
    minutes: 6,
    order: 5,
    sections: [
      {
        sectionId: 'state-intro',
        title: 'The useState Hook',
        body: 'State lets components remember information like user input or UI toggles between renders.',
        label: 'Counter.jsx',
        code: 'import { useState } from "react";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>;\n}',
      },
    ],
  },
  {
    lessonId: 6,
    courseId: 'react-fundamentals',
    title: 'Handling User Input & Forms',
    minutes: 5,
    order: 6,
  },
  {
    lessonId: 7,
    courseId: 'react-fundamentals',
    title: 'Lifting State Up',
    minutes: 3,
    order: 7,
  },
  {
    lessonId: 8,
    courseId: 'react-fundamentals',
    title: 'Conditional Rendering & Lists',
    minutes: 2,
    order: 8,
  },
];

const FALLBACK_PUZZLES: Puzzle[] = [
  {
    puzzleId: 1,
    courseId: 'react-fundamentals',
    topic: 'Component basics',
    prompt: 'Name the parameter that receives props.',
    instruction: 'Fill in the function parameter so the body works.',
    fileName: 'Greeting.js',
    code: 'function Greeting(__BLANK__) {\n  return <h2>Hello, {props.name}!</h2>;\n}',
    answers: ['props'],
    hint: 'Look at how the body reads the data - the parameter needs the same name.',
    explanation: 'The body reads props.name, so the parameter must be called props.',
    xpReward: 25,
  },
  {
    puzzleId: 2,
    courseId: 'react-fundamentals',
    topic: 'Passing props',
    prompt: 'Pass a name to the Greeting component.',
    instruction: 'Use the string "Kaushalya" as the prop value.',
    fileName: 'App.js',
    code: 'function App() {\n  return (\n    <Greeting name={__BLANK__} />\n  );\n}',
    answers: ['"Kaushalya"', "'Kaushalya'"],
    hint: 'Text values in JavaScript need quotes around them.',
    explanation: 'Strings need quotes: name={"Kaushalya"} or name="Kaushalya".',
    xpReward: 25,
  },
  {
    puzzleId: 3,
    courseId: 'react-fundamentals',
    topic: 'Reading props',
    prompt: 'Display the name the parent passed in.',
    instruction: 'The parent renders <Greeting name="Kaushalya" />.',
    fileName: 'Greeting.js',
    code: 'function Greeting(props) {\n  return <h2>Hello, {__BLANK__}!</h2>;\n}',
    answers: ['props.name'],
    hint: 'Props arrive as one object. Read the key the parent used.',
    explanation: 'The parent passes a name prop, so read it with props.name.',
    xpReward: 25,
  },
  {
    puzzleId: 4,
    courseId: 'react-fundamentals',
    topic: 'Destructuring props',
    prompt: 'Destructure the name prop.',
    instruction: 'Unpack the name directly in the function parameters.',
    fileName: 'Greeting.js',
    code: 'function Greeting({ __BLANK__ }) {\n  return <h2>Hello, {name}!</h2>;\n}',
    answers: ['name'],
    hint: 'Type the exact property name you want to extract.',
    explanation: 'Destructuring pulls name straight out of the props object.',
    xpReward: 30,
  },
];

export async function fetchCourse(courseId = 'react-fundamentals'): Promise<Course> {
  try {
    const res = await fetch(`${API_BASE}/courses/${courseId}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch {
    return {
      courseId: 'react-fundamentals',
      title: 'React Fundamentals',
      description: 'Master core reactive components, unidirectional props, virtual DOM and declarative state.',
      level: 'Beginner',
      totalLessons: 8,
      category: 'Frontend Development',
      icon: 'Atom',
    };
  }
}

export async function fetchLessons(courseId = 'react-fundamentals'): Promise<Lesson[]> {
  try {
    const res = await fetch(`${API_BASE}/lessons?courseId=${courseId}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data && json.data.length > 0 ? json.data : FALLBACK_LESSONS;
  } catch {
    return FALLBACK_LESSONS;
  }
}

export async function fetchLessonById(lessonId: number): Promise<Lesson | null> {
  try {
    const res = await fetch(`${API_BASE}/lessons/${lessonId}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch {
    const match = FALLBACK_LESSONS.find((l) => l.lessonId === lessonId);
    return match || FALLBACK_LESSONS[0];
  }
}

export async function fetchPuzzles(courseId = 'react-fundamentals'): Promise<Puzzle[]> {
  try {
    const res = await fetch(`${API_BASE}/puzzles?courseId=${courseId}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data && json.data.length > 0 ? json.data : FALLBACK_PUZZLES;
  } catch {
    return FALLBACK_PUZZLES;
  }
}

export async function fetchPuzzleById(puzzleId: number): Promise<Puzzle | null> {
  try {
    const res = await fetch(`${API_BASE}/puzzles/${puzzleId}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch {
    const match = FALLBACK_PUZZLES.find((p) => p.puzzleId === puzzleId);
    return match || FALLBACK_PUZZLES[0];
  }
}

export async function verifyPuzzleSubmission(
  puzzleId: number,
  answer: string,
  userEmail = 'kaushalya@devcraft.io'
): Promise<VerificationResponse> {
  try {
    const res = await fetch(`${API_BASE}/puzzles/${puzzleId}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answer, userEmail }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    // Offline verification fallback
    const puzzle = FALLBACK_PUZZLES.find((p) => p.puzzleId === puzzleId);
    if (!puzzle) {
      return { success: false, isCorrect: false, xpAwarded: 0, message: 'Puzzle not found' };
    }
    const cleanAnswer = (answer || '').trim().toLowerCase();
    const isCorrect = puzzle.answers.some((a) => a.trim().toLowerCase() === cleanAnswer);
    return {
      success: true,
      isCorrect,
      xpAwarded: isCorrect ? puzzle.xpReward : 0,
      hint: isCorrect ? null : puzzle.hint,
      explanation: isCorrect ? puzzle.explanation : null,
    };
  }
}

export async function fetchUserProgress(userEmail = 'kaushalya@devcraft.io'): Promise<UserProgress> {
  try {
    const res = await fetch(`${API_BASE}/progress/${encodeURIComponent(userEmail)}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch {
    // Local storage persistence fallback if backend is offline
    const saved = localStorage.getItem(`devcraft_progress_${userEmail}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // pass
      }
    }
    return {
      userEmail,
      courseId: 'react-fundamentals',
      totalXp: 120,
      completedLessons: [1, 2],
      solvedPuzzles: [1],
      streakDays: 4,
    };
  }
}
