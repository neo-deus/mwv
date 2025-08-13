import { type Task } from '../types/types';

const URL = 'http://localhost:3001/api';

export const taskApi = {
  getAllTasks: async (): Promise<Task[]> => {
    try {
      const response = await fetch(`${URL}/tasks`);
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message);
      }
      
      return result.data;
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  },

  createTask: async (title: string): Promise<Task> => {
    try {
      const response = await fetch(`${URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title }),
      });
      
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || 'Failed to create task');
      }
      
      if (!result.data) {
        throw new Error('No task data returned');
      }
      
      return result.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  },
};
