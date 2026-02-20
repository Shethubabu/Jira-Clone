import type { State } from '../types'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import TaskCard from './TaskCard'
import { Droppable, Draggable } from '@hello-pangea/dnd'

interface ColumnProps {
  state: State
}

const Column = ({ state }: ColumnProps) => {
  const tasks = useSelector((root: RootState) =>
    root.tasks.filter((t) => t.state === state.name)
  )

  return (
    <Droppable droppableId={state.name}>
      {(provided) => (
        <div
          {...provided.droppableProps}
          ref={provided.innerRef}
          className="flex flex-col bg-white/90 backdrop-blur-md rounded-xl p-4 min-w-[280px] shadow-xl hover:shadow-2xl transition-shadow duration-300 relative"
        >
          <h2 className="font-bold text-lg mb-3 text-gray-800">{state.name}</h2>
          <div className="flex flex-col gap-3">
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                      ...provided.draggableProps.style,
                      zIndex: snapshot.isDragging ? 50 : 10
                    }}
                  >
                    <TaskCard task={task} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        </div>
      )}
    </Droppable>
  )
}

export default Column