import React, {createContext, useContext, useEffect, useMemo, useReducer} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Task} from '../types';
import {useAuth} from './AuthContext';
import {sortTasks} from '../utils/sort';

type State = {
  tasks: Task[];
  loading: boolean;
};

type Action =
  | {type: 'LOAD'; payload: Task[]}
  | {type: 'ADD'; payload: Task}
  | {type: 'UPDATE'; payload: Task}
  | {type: 'DELETE'; payload: string}
  | {type: 'TOGGLE'; payload: string};

const TasksContext = createContext<{
  tasks: Task[];
  loading: boolean;
  addTask: (t: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>) => Promise<void>;
  updateTask: (t: Task) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
} | undefined>(undefined);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOAD':
      return {tasks: action.payload.sort(sortTasks), loading: false};
    case 'ADD': {
      const tasks = [...state.tasks, action.payload].sort(sortTasks);
      return {tasks, loading: false};
    }
    case 'UPDATE': {
      const tasks = state.tasks.map(t => t.id === action.payload.id ? action.payload : t).sort(sortTasks);
      return {tasks, loading: false};
    }
    case 'DELETE': {
      const tasks = state.tasks.filter(t => t.id !== action.payload).sort(sortTasks);
      return {tasks, loading: false};
    }
    case 'TOGGLE': {
      const tasks = state.tasks.map(t => t.id === action.payload ? {...t, completed: !t.completed, updatedAt: new Date().toISOString()} : t).sort(sortTasks);
      return {tasks, loading: false};
    }
    default:
      return state;
  }
}

async function save(uid: string, tasks: Task[]) {
  await AsyncStorage.setItem(`tasks:${uid}`, JSON.stringify(tasks));
}

export const TasksProvider: React.FC<React.PropsWithChildren> = ({children}) => {
  const {user} = useAuth();
  const [state, dispatch] = useReducer(reducer, {tasks: [], loading: true});

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!user) return;
      const raw = await AsyncStorage.getItem(`tasks:${user.uid}`);
      if (mounted) {
        dispatch({type: 'LOAD', payload: raw ? JSON.parse(raw) : []});
      }
    })();
    return () => { mounted = false; };
  }, [user?.uid]);

  useEffect(() => {
    if (user) save(user.uid, state.tasks);
  }, [state.tasks, user?.uid]);

  const value = useMemo(() => ({
    tasks: state.tasks,
    loading: state.loading,
    async addTask(input: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>) {
      const now = new Date().toISOString();
      const task: Task = {...input, id: Math.random().toString(36).slice(2), createdAt: now, updatedAt: now, completed: false};
      dispatch({type: 'ADD', payload: task});
    },
    async updateTask(task: Task) {
      dispatch({type: 'UPDATE', payload: task});
    },
    async deleteTask(id: string) {
      dispatch({type: 'DELETE', payload: id});
    },
    async toggleTask(id: string) {
      dispatch({type: 'TOGGLE', payload: id});
    },
  }), [state]);

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
};

export const useTasks = () => {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks must be used within TasksProvider');
  return ctx;
};
