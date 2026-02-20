const Sidebar = () => {
  return (
    <div className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-gray-50 dark:bg-gray-900 p-6 shadow-lg flex flex-col">
      <h2 className="font-bold text-xl mb-6 text-gray-700 dark:text-gray-200">Boards</h2>
      <ul className="flex flex-col gap-2">
        <li className="p-3 rounded-lg bg-white dark:bg-gray-800 hover:bg-indigo-100 dark:hover:bg-indigo-800 cursor-pointer shadow-sm">
          Default Board
        </li>
      </ul>
    </div>
  )
}

export default Sidebar