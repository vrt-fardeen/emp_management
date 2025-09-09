import React, { use } from "react";
import { useState } from "react";
import { AuthContext } from "../../context/AuthProvider.jsx";
import { useContext } from "react";

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext);

    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [assignTo, setAssignTo] = useState('');
    const [taskDate, settaskDate] = useState('');
    const [category, setCategory] = useState('');

    const [newTask, setNewTask] = useState({});

    const submitHandler = (e) => {
        e.preventDefault();

        setNewTask({taskTitle, taskDescription, assignTo, taskDate, category, active: false, newTask: true, complete:false, failed: false} );

        const data =  userData;
        

        data.forEach(function(elem) {
            if(assignTo == elem.firstName){
                elem.tasks.push(newTask);
                elem.taskCount.newTask = elem.taskCount.newTask+1;
            }
        })
        
        setUserData(data);
        console.log(data);        

        setAssignTo('');
        setCategory('');
        setTaskDescription('');
        setTaskTitle('');
        settaskDate('');
    }


    return(
         <div className="p-5 bg-[#1c1c1c] mt-5 rounded">

                <form onSubmit={(e) => {
                    submitHandler(e);
                }}
                 className="flex flex-wrap w-full  items-start justify-between">


                    <div className="w-1/2">
                        <div>
                            <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
                            <input
                            value={taskTitle}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" placeholder="make a UI design"></input>
                        </div>

                        <div>
                            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
                            <input
                             value={taskDate}
                            onChange={(e) => settaskDate(e.target.value)}
                            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="date"></input>
                        </div>

                        <div>
                            <h3 className="text-sm text-gray-300 mb-0.5">Assign To</h3>
                            <input
                             value={assignTo}
                            onChange={(e) => setAssignTo(e.target.value)}
                            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" placeholder="Employee Name"></input>
                        </div>

                        <div>
                            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
                            <input 
                             value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" placeholder="design, dev, etc" />

                        </div>

                    </div>
                    

                     <div className="w-1/2 flex flex-col items-start">
                        <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
                        <textarea
                         value={taskDescription}
                            onChange={(e) => setTaskDescription(e.target.value)}
                        className="w-full h-44 text-sm py-2 px-4 rounded outline-non bg-transparent border-[1px] border-gray-400"></textarea>
                        <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full">Create Task</button>
                    </div>

                    
                </form>
            </div>
    )
}

export default CreateTask;