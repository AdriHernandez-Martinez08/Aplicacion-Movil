import { Task } from './task';

export interface TaskFormProps {
  onSubmit: (task: Omit<Task, 'id'>) => void;
  initial?: Task;
}