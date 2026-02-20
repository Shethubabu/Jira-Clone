import type { Task } from '../types'

const priorityColors: Record<string, string> = {
  'Low': 'bg-green-200 border-green-400',
  'Medium': 'bg-yellow-200 border-yellow-400',
  'High': 'bg-orange-300 border-orange-500',
  'Very Important': 'bg-red-400 text-white border-red-600'
}

interface TaskCardProps {
  task: Task
}

const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <div
      className={`p-4 rounded-lg border-l-4 shadow-md cursor-pointer hover:scale-105 transform transition-all duration-300 ${priorityColors[task.priority]}`}
      style={{ zIndex: 10, position: 'relative' }}
    >
      <h3 className="font-semibold text-gray-800">{task.name}</h3>
      <p className="text-gray-600 text-sm mt-1">{task.description}</p>
      <p className="text-xs mt-2 text-gray-500">{task.assignee} • {task.deadline}</p>
    </div>
  )
}

export default TaskCard