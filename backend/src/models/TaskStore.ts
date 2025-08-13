import { type Task } from "../types/types";

let tasks: Task[] = [
  {
    id: 1,
    title: "Complete project documentation",
    completed: false,
  },
  {
    id: 2,
    title: "Review code changes",
    completed: true,
  },
  {
    id: 3,
    title: "Deploy to production",
    completed: false,
  },
];

let nextId = 4;

export const getAllTasks = (): Task[] => {
  return tasks;
};

export const createTask = (title: string): Task => {
  const newTask: Task = {
    id: nextId++,
    title,
    completed: false,
  };

  tasks.push(newTask);
  return newTask;
};

