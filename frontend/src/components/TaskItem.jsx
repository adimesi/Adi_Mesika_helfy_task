import '../styles/TaskItem.css';
function TaskItem({ task, onEdit, onDelete, onToggleCompletion }) {

    return (
        <div className={`task-item ${task.priority}`}>{task.priority.toLowerCase()}
            <h3 className={task.completed ? 'completed' : ''}>{task.title}</h3>
            <p>{task.description}</p>
            <p>Completed : {task.completed ? 'Yes' : 'No'}</p>
            <button onClick={() => onToggleCompletion(task.id)}>
                {task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
            </button>
            <button onClick={() => onEdit(task)}>Edit</button>
            <button onClick={() => onDelete(task.id)}>Delete</button>
            <p>Created At: {task.createdAt ? new Date(task.createdAt).toLocaleString() : ''}</p>
            <p style={
                task.priority === 'high' ? { color: 'red' } :
                task.priority === 'medium' ? { color: 'orange' } :
                { color: 'green' }
            }>Priority: {task.priority}</p>
        </div>
        
        
    );
}


export default TaskItem;