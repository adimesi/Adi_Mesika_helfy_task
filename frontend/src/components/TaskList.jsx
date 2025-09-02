import "../styles/TaskListCarousel.css";
import  { useState } from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks = [], onEdit, onDelete, onToggleCompletion }) {
    const [index, setIndex] = useState(0);

    if (!tasks.length) {
        return <div className="task-list"><p>No tasks available</p></div>;
    }

    const handleNext = () => {
        setIndex((prev) => (prev + 1) % tasks.length);
    };
    const handlePrev = () => {
        setIndex((prev) => (prev - 1 + tasks.length) % tasks.length);
    };

    return (
        <div className="task-list-carousel">
            <div className="buttons">
                <button onClick={handlePrev} aria-label="Previous Task">&#8592;</button>
                <TaskItem
                    task={tasks[index]}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleCompletion={onToggleCompletion}
                />
                <button onClick={handleNext} aria-label="Next Task">&#8594;</button>
            </div>
            <div style={{ marginTop: 12, fontSize: 14, color: '#555', textAlign: 'center' }}>
                Task {index + 1} of {tasks.length}
            </div>
        </div>
    );
}

export default TaskList;