import {FaBars,FaPlus} from "react-icons/fa";
function Nav({handleSidebar,handleModal,trash}){
    return(
        <div className="flex bg-fuchsia-950 p-2 text-gray-300 font-semibold text-3xl justify-between">
             <button onClick={handleSidebar} className="md:hidden ">
                <FaBars/></button>
                
            <h1 className="ml-2">TODO</h1>
            <button onClick={handleModal}><FaPlus/></button>
               
        </div>
  

    )
}
export default Nav