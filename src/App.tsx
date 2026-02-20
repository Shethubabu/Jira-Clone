
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Board from './components/Board'

const App = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <Board />
      </div>
    </div>
  )
}

export default App
