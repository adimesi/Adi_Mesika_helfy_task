function TaskFilter({ filter, setFilter }) {
    return (
        <div className="task-filter">
            <label>Filter: </label>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
            </select>
        </div>
    );
}

export default TaskFilter;