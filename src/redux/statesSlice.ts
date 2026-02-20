import { createSlice,type PayloadAction } from '@reduxjs/toolkit'
import type { State } from '../types'
import { v4 as uuid } from 'uuid'

const initialState: State[] = [
  { id: uuid(), name: 'Todo', color: 'bg-blue-200' },
  { id: uuid(), name: 'In Progress', color: 'bg-yellow-200' },
  { id: uuid(), name: 'Completed', color: 'bg-green-200' },
  { id: uuid(), name: 'PR Review', color: 'bg-purple-200' },
]

const statesSlice = createSlice({
  name: 'states',
  initialState,
  reducers: {
    addState: (state, action: PayloadAction<{ name: string; color: string }>) => {
      state.push({ id: uuid(), ...action.payload })
    },

    reorderStates: (_state, action: PayloadAction<State[]>) => {
      return action.payload
    },
  },
})

export const { addState, reorderStates } = statesSlice.actions
export default statesSlice.reducer
