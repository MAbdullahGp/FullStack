import { tasksReducer } from '../src/context/tasksReducer.js';

const before = [];
const sampleTask = {
  id: 1,
  title: 'Review React Hooks and Context API',
  priority: 'high',
  done: false,
  createdAt: '2026-12-08T15:00:00.000Z',
};

const afterAdd = tasksReducer(before, { type: 'add', payload: sampleTask });
const afterToggle = tasksReducer(afterAdd, { type: 'toggle', payload: 1 });

console.log('=== Reducer Purity Check ===');
console.log('1) before (must still be []):', before);
console.log('2) afterAdd (1 task, done: false):', afterAdd);
console.log('3) afterToggle (1 task, done: true):', afterToggle);
console.log('Immutable check (before !== afterAdd):', before !== afterAdd);
console.log('Immutable check (afterAdd !== afterToggle):', afterAdd !== afterToggle);
console.log('Original task still done=false:', afterAdd[0].done === false);
