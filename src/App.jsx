import { useState } from 'react'
import { FaTrash } from "react-icons/fa";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Todo from './components/Todo.jsx';
import Modal from './components/Modal.jsx';

//import './App.css'

function App() {
  const [sidebar, setSidebar] = useState(false)
  const [modal, setModal] = useState(false)
  const [task,setTask] = useState("")
  const [tasks, setTasks] = useState([])
  const [trash, setTrash] = useState(null)
  const [selectedTasks, setSelectedTasks] = useState(null)

  function handleSidebar(){
    setSidebar(prev=>!prev)
  }
  function handleModal(){
    setModal(prev=>!prev)
     setTask("")
  }
  function handleInput(event){
    setTask(event.target.value);
  }
  
 function addTask(){
  setTasks(prev => [...prev, { text: task, deleted: false }])
 }
  return (
    <>
   <Todo handleSidebar={handleSidebar} handleModal={handleModal} task={task}/>
  
   <div className="flex h-screen ">
   

    <div className={
  sidebar
    ? "flex flex-col gap-3 bg-mauve-500 text-fuchsia-950 w-40 text-2xl"
    : "hidden md:block flex flex-col gap-3 bg-mauve-500 text-fuchsia-950 w-40 text-2xl"
}>
 <h1 className='font-semibold' onClick={() => setSelectedTasks(null)}>
  ALL TODOS
</h1>
   {tasks.map((t, index) => (
  <p key={index} onClick={() => setSelectedTasks(index)} className="cursor-pointer hover:bg-gray-200 p-1">
    {t.text}
  </p>

))}

        </div> 
   <div className='p-4 flex flex-col gap-2'>
  {(selectedTasks === null ? tasks : [tasks[selectedTasks]]).map((t, index) => (
    <div key={index} className="flex items-center gap-2 ">

      <input type="checkbox" />

     <p className={`text-2xl text-fuchsia-950 ${t.deleted ? "line-through" : ""}`}>
  {t.text}
</p>

   <FaTrash onClick={() => {
  const copy = [...tasks]

  const realIndex =
    selectedTasks === null
      ? index
      : selectedTasks
 
  copy[realIndex].deleted = true
  setTasks(copy)
}} />

    </div>
  ))}
</div>
        
          {modal &&(
          <div className=" flex items-center">
        <Modal handleModal={handleModal} handleInput={handleInput} addTask={addTask} task={task}/></div>)}
        </div>
      <div>
  
</div>
    </>
  )
}

export default App  