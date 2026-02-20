import { useState } from 'react'
import CreateTaskModal from './CreateTaskModal'
import SettingsModal from './SettingsModal'
import { Button } from './ui/button'

const Navbar = () => {
  const [openCreate, setOpenCreate] = useState(false)
  const [openSettings, setOpenSettings] = useState(false)

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg text-white">
      <h1 className="font-bold text-2xl tracking-wide drop-shadow-lg">Jira Clone</h1>
      <div className="space-x-4">
        <Button
          variant="secondary"
          className="bg-white text-purple-600 hover:bg-gray-100"
          onClick={() => setOpenCreate(true)}
        >
          Create
        </Button>
        <Button
          variant="secondary"
          className="bg-white text-purple-600 hover:bg-gray-100"
          onClick={() => setOpenSettings(true)}
        >
          Settings
        </Button>
      </div>

      <CreateTaskModal open={openCreate} setOpen={setOpenCreate} />
      <SettingsModal open={openSettings} setOpen={setOpenSettings} />
    </div>
  )
}

export default Navbar