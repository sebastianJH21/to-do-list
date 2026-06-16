import { useState, useEffect } from "react";
import './ListTasks.css';
import { FaTrash} from 'react-icons/fa';

function ListTasks({ textSearch, statusFind }) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const changeCheckBox = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ))
    }
    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id ))
    }
    const filteredTasks = tasks.filter(task => {
        const matchesText = textSearch === null || task.title.toLowerCase().includes(textSearch.toLowerCase())
        const matchesSatus = statusFind === null || task.completed === statusFind 
        return matchesText && matchesSatus
    })


    const loadData = async () => {
        try {

            const response = await fetch('https://jsonplaceholder.typicode.com/todos')

            if (response.ok) {
                const data = await response.json();
                setTasks(data)
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div className="container-table">
            <table style={loading ? { borderRadius: '0 0 10px 10px' } : {}}>
                <tbody >
                    {loading ? (
                        <tr className="loading"><td columnspan="3">Loading ...</td></tr>
                    ) : (
                        <>
                            {filteredTasks.map((task) => (
                                <tr key={task.id}>
                                    <td>
                                        <input className="task-checkbox" type="checkbox" onChange={() => changeCheckBox(task.id)} checked={task.completed} />
                                    </td>
                                    <td className={task.completed ? 'title text-crossed' : 'title'}>{task.title}</td>
                                    <td className="actions">
                                        <button className="btn-delete" onClick={() => deleteTask(task.id)}>
                                            <FaTrash />
                                        </button>

                                        {/* <button className="btn-edit">
                                            <FaEdit />
                                        </button> */}
                                    </td>
                                </tr>
                            ))}
                        </>
                    )}
                </tbody>
            </table>
        </div >
    )
}

export default ListTasks;