import  { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addState, reorderStates } from '../redux/statesSlice'
import type{ RootState } from '../redux/store'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'

interface Props { open: boolean; setOpen: (open: boolean) => void }

const SettingsModal = ({ open, setOpen }: Props) => {
  const dispatch = useDispatch()
  const states = useSelector((state: RootState) => state.states)
  const [newStateName, setNewStateName] = useState('')
  const [newColor, setNewColor] = useState('bg-blue-200')

  const handleAdd = () => {
    if (!newStateName) return
    dispatch(addState({ name: newStateName, color: newColor }))
    setNewStateName(''); setNewColor('bg-blue-200')
  }

  const handleDragEnd = (result: any) => {
    if (!result.destination) return
    const items = Array.from(states)
    const [reordered] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reordered)
    console.log(result)
    dispatch(reorderStates(items))
    console.log("states :",states)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Settings</DialogTitle></DialogHeader>
        <div className="flex flex-col gap-3 mt-2">
          <Input placeholder="New State Name" value={newStateName} onChange={e => setNewStateName(e.target.value)} />
          <Input placeholder="Tailwind Color (bg-blue-200)" value={newColor} onChange={e => setNewColor(e.target.value)} />
          <Button onClick={handleAdd}>Add State</Button>

          <h3 className="mt-4 font-semibold">Reorder States</h3>
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="states">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="flex flex-col gap-2 mt-2">
                  {states.map((s, index) => (
                    <Draggable key={s.id} draggableId={s.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`p-2 rounded shadow ${s.color}`}
                        >{s.name}</div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default SettingsModal
