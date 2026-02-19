import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Task } from '../types'
import { v4 as uuid } from 'uuid'

const initialState: Task[] = []

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Omit<Task, 'id'>>) => {
      state.push({ ...action.payload, id: uuid() })
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.findIndex(t => t.id === action.payload.id)
      if (index !== -1) state[index] = action.payload
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      return state.filter(t => t.id !== action.payload)
    },
    moveTask: (state, action: PayloadAction<{ id: string; state: string }>) => {
      const task = state.find(t => t.id === action.payload.id)
      if (task) task.state = action.payload.state
    },
  },
})

export const { addTask, updateTask, deleteTask, moveTask } = tasksSlice.actions
export default tasksSlice.reducer
