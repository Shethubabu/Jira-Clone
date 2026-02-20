import Column from './Column'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../redux/store'
import { DragDropContext, type DropResult } from '@hello-pangea/dnd'
import { moveTask } from '../redux/tasksSlice'

const Board = () => {
  const states = useSelector((state: RootState) => state.states)
  const dispatch = useDispatch()

  const onDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result
    if (!destination) return
    dispatch(moveTask({ id: draggableId, state: destination.droppableId }))
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 p-6 ml-64 mt-16 h-[calc(100vh-4rem)] overflow-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 scroll-smooth">
        {states.map((state) => (
          <Column key={state.id} state={state} />
        ))}
      </div>
    </DragDropContext>
  )
}

export default Board