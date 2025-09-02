import {useState, useEffect} from "react";
import "../styles/TaskForm.css";

function TaskForm({ initialData = {}, onSubmit, onCancel }) {
    const [task, setTask] = useState({
        title: initialData.title || '',
        description: initialData.description || '',
        completed: initialData.completed || false,
        createdAt: initialData.createdAt ? new Date(initialData.createdAt).toISOString() : new Date().toISOString(),
        priority: initialData.priority || 'low'
    });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setTask({
            title: initialData.title || '', 
            description: initialData.description || '',
            completed: initialData.completed || false,
            createdAt: initialData.createdAt ? new Date(initialData.createdAt).toISOString() : new Date().toISOString(),
            priority: initialData.priority || 'low'
        });
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTask(prev => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try{
            await onSubmit(task);
            setError(null);
        }
        catch(err){
            setError(err.message);
        }
        setLoading(false);
    }


    return(
        <form className="task-form" onSubmit={handleSubmit}>
            <h3 >{initialData.id ? 'Edit Task' : 'New Task'}</h3>
            <label>Title:</label>
            <input
                type="text"
                placeholder="Title"
                name="title"
                value={task.title}
                onChange={handleChange}
                required
            />
            <label>Description:</label>
            <textarea
                placeholder="Description"
                name="description"
                value={task.description}
                onChange={handleChange}
                required
            />
            
            <label> Completed:</label>
            <select name="completed" value={task.completed} onChange={handleChange}>
                <option value={false}>InCoplete</option>
                <option value={true}>Completed</option>
            </select>
            <label>Priority:</label>
            <select name="priority" value={task.priority} onChange={handleChange}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            {error && <p className="error">{error}</p>}
            
            <button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Task'}</button>
            <button type="button" onClick={onCancel} disabled={loading}>Cancel</button>
        </form>
    

    );}

export default TaskForm;
