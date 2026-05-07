function Modal({handleInput,handleModal,addTask,task}){
   
    return(
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
  <div className="relative flex flex-col justify-center text-fuchsia-950 bg-white p-4 gap-3 rounded-lg w-80 shadow-lg">
    <button onClick={handleModal} className="absolute top-2 right-2 text-red-600 font-bold">X</button>
            <h3 className="text-fuchsia-950 text-2xl">Add New Task</h3>
            <input type="text" value={task} onChange={handleInput} className="border border-b"/>
            <div className="flex gap-3">
                
            <button onClick={handleModal} className="bg-red-600 p-2 text-amber-50 border rounded-2xl">Cancel</button>
            <button onClick={addTask} className="bg-green-600 p-2 text-amber-50 border rounded-2xl">Add</button>
        </div>
        </div>
        </div>
    )
}
export default Modal