import type { CheckpointQuestion, CourseLesson, LessonResource, NoteSection, VideoMarker } from '../types/learning';

export const course = {
  title: 'React Fundamentals',
  lessonTitle: 'Components and Props',
  lessonIndex: 4,
  totalLessons: 8,
  level: 'Beginner',
  streakDays: 5,
  attempt: 2,
};

export const levels = ['Beginner', 'Intermediate', 'Advanced'] as const;

export const courseLessons: CourseLesson[] = [
  { id: 1, title: 'Introduction', minutes: 2, status: 'completed' },
  { id: 2, title: 'JSX basics', minutes: 3, status: 'completed' },
  { id: 3, title: 'Your first component', minutes: 4, status: 'completed' },
  { id: 4, title: 'Components and Props', minutes: 8, status: 'current' },
  { id: 5, title: 'State and events', minutes: 6, status: 'upcoming' },
  { id: 6, title: 'Handling user input', minutes: 5, status: 'upcoming' },
  { id: 7, title: 'Lifting state up', minutes: 3, status: 'upcoming' },
  { id: 8, title: 'Conditional rendering', minutes: 2, status: 'upcoming' },
];

export const lessonResources: LessonResource[] = [
  { id: 'starter', label: 'Starter code', kind: 'code' },
  { id: 'transcript', label: 'Lesson transcript', kind: 'transcript' },
];

export const noteSections: NoteSection[] = [
  {
    id: 'what-are-props',
    title: 'What are props?',
    body: 'Props pass data from a parent component to a child component. Treat props as read-only.',
    label: 'Greeting.jsx',
    code: 'function Greeting({ name }) {\n  return <h2>Hello, {name}!</h2>;\n}\n\n// Usage\n<Greeting name="Kaushalya" />',
  },
  {
    id: 'one-component',
    title: 'One component, many outputs',
    body: 'Because the data comes from outside, the same component renders different content every time you use it.',
    label: 'App.jsx',
    code: '<Greeting name="Kaushalya" />\n<Greeting name="Nimal" />\n<Greeting name="Ayesha" />',
  },
  {
    id: 'read-only',
    title: 'Props are read-only',
    body: 'A component should never change its own props. When a value needs to change over time, that is a job for state — coming up in lesson 5.',
    label: 'Greeting.jsx',
    code: 'function Greeting({ name }) {\n  name = "Someone else"; // Avoid this\n  return <h2>Hello, {name}!</h2>;\n}',
  },
];

export const keyTakeaway = 'Reuse one component with different data.';

export const learningOutcomes = [
  'What components are and why they are useful',
  'How to pass data using props',
  'Use props to make components reusable',
  'Common patterns and gotchas',
];

export const videoLesson = {
  title: 'Passing data with props',
  durationSec: 510,
  startSec: 0,
  checkpointSec: 6,
  caption: 'Learn how to pass and display props in a reusable component.',
  code: 'function Greeting({ name }) {\n  return (\n    <h1>Hello, {name}!</h1>\n  );\n}\n\nexport default function App() {\n  return <Greeting name="Kaushalya" />;\n}',
  videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
};

export const videoMarkers: VideoMarker[] = [
  { sec: 6, label: 'Checkpoint · Props parameter', checkpoint: true },
  { sec: 200, label: 'Checkpoint · Reading props', checkpoint: true },
  { sec: 320, label: 'Destructuring props' },
  { sec: 420, label: 'Reusing components' },
];

export const checkpointQuestions: CheckpointQuestion[] = [
  {
    sec: 6,
    prompt: 'Name the parameter that receives data in a React component.',
    label: 'Greeting.js',
    code: 'function Greeting(__BLANK__) {\n  return <h1>Hello!</h1>;\n}',
    answers: ['props'],
    explanation: 'React passes data into the function as an object named props.',
  },
  {
    sec: 200,
    prompt: 'Complete the code to display the name prop.',
    label: 'Missing property',
    code: 'function Greeting(props) {\n  return <h2>Hello, {props.__BLANK__}</h2>;\n}',
    answers: ['name'],
    explanation: 'Props are accessed as properties on the props object.',
  },
];

export const videoCaptions = [
  'The parent decides what data to pass down.',
  'Here, App passes the name "Kaushalya" to Greeting.',
  'Greeting reads it and renders it inside the heading.',
  'Change the prop, and the output changes with it.',
];

export const checkpoint = {
  prompt: 'Complete the code to display the name prop.',
  label: 'Missing property',
  code: 'function Greeting(props) {\n  return <h2>Hello, {props.__BLANK__}</h2>;\n}',
  answers: ['name'],
};

export const nextUp = {
  title: 'State and events',
  meta: 'Lesson 5 of 8 · 6 min',
};
