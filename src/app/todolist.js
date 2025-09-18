import { useState } from "react";

function TodoList() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([
        { id: 1, name: "Belajar React" },
        { id: 2, name: "Nyoba todo" },
        { id: 3, name: "harus bisa"},
    ]);

    const inputTask = (event) => {
        setTask(event.target.value);
    }

    const addTask = (event) => {
        event.preventDefault();
        if (task === "") return;
        const newTask = { id: Date.now(), name: task };
        
        setTasks([...tasks, newTask]);
        setTask("");
    }

    const deleteTask = (id) => {
        const filteredTasks = tasks.filter((task) => task.id !== id);
        setTasks(filteredTasks);
    }
    
    const editTask = (id) => {
        const newName = prompt("Enter new task name:");
        if (!newName) return;
        const updatedTasks = tasks.map((task) => 
            task.id === id ? { ...task, name: newName } : task
        );
        setTasks(updatedTasks);
    }


    return (
        <div className="p-6">
            <form className="flex gap-4 mb-4" onSubmit={addTask}>
                <input className="p-4 rounded border flex-grow" type="text" placeholder="New Task" value={task} onChange={inputTask} />
                <button className="p-4 bg-blue-600 text-white rounded" type="submit">Add</button>
            </form>
            <ul className="list-disc list-inside">
                {tasks.map((task) => (
                    <li key={task.id} className="flex justify-between items-center mb-2">
                        {task.name}
                        <button className="p-2 bg-gray-600 text-white rounded" onClick={() => editTask(task.id)}>Edit</button>
                        <button className="p-2 bg-red-600 text-white rounded" onClick={() => deleteTask(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TodoList;
