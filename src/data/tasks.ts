export type Task = {
  id: number;
  title: string;
  notes: string;
  done: boolean;
};

export const initialTasks: Task[] = [
  { id: 1, title: 'Finish SIS 3 task app', notes: 'Publish on GitHub Pages and submit the repo link', done: false },
  { id: 2, title: 'Read the negotiation case', notes: 'Prepare three questions for the seminar', done: false },
  { id: 3, title: 'Buy groceries', notes: 'Milk, bread, apples', done: true },
];