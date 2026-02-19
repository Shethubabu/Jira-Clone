import  { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTask } from '../redux/tasksSlice'
import type { RootState } from '../redux/store'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

interface Props { open: boolean; setOpen: (open: boolean) => void }

const CreateTaskModal = ({ open, setOpen }: Props) => {
  const dispatch = useDispatch()
  const states = useSelector((state: RootState) => state.states)
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [deadline, setDeadline] = useState('')
  const [assignee, setAssignee] = useState('')
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Very Important'>('Low')
  const [stateName, setStateName] = useState(states[0]?.name || 'Todo')

  const handleSubmit = () => {
    if (!name) return
    dispatch(addTask({ name, description: desc, deadline, assignee, priority, state: stateName }))
    setOpen(false)
    setName(''); setDesc(''); setDeadline(''); setAssignee(''); setPriority('Low')
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Create Task</DialogTitle></DialogHeader>
        <div className="flex flex-col gap-3 mt-2">
          <Input placeholder="Task Name" value={name} onChange={e => setName(e.target.value)} />
          <Input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
          <Input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
          <Input placeholder="Assignee" value={assignee} onChange={e => setAssignee(e.target.value)} />

          <Select onValueChange={v => setPriority(v as any)}>
            <SelectTrigger><SelectValue placeholder="Priority" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Very Important">Very Important</SelectItem>
            </SelectContent>
          </Select>

          <Select onValueChange={v => setStateName(v)}>
            <SelectTrigger><SelectValue placeholder="State" /></SelectTrigger>
            <SelectContent>
              {states.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
            </SelectContent>
          </Select>

          <Button onClick={handleSubmit} className="mt-2">Create</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CreateTaskModal
