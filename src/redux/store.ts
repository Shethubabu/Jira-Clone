import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './tasksSlice'
import statesReducer from './statesSlice'

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    states: statesReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
