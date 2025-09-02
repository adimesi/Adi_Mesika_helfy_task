const backend_api = "http://localhost:4000/api/tasks";


export async function getTasks() {
    const res = await fetch(backend_api+'/');
    if (!res.ok) {
        throw new Error('Failed to fetch tasks');
    }
    return res.json();
}

export async function createTask(task) {
    const res = await fetch(backend_api+'/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
    });
    if (!res.ok) {
        throw new Error('Failed to create task');
    }
    return res.json();
}

export async function updateTask(id, task) {
    const res = await fetch(backend_api+`/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
    });
    if (!res.ok) {
        throw new Error('Failed to update task');
    }
    return res.json();
}

export async function deleteTask(id) {
    const res = await fetch(backend_api+`/${id}`, {
        method: 'DELETE'
    });
    if (!res.ok) {
        throw new Error('Failed to delete task');
    }
    return res.json();
}

export async function toggleTaskCompletion(id) {
    const res = await fetch(backend_api+`/${id}/toggle`, {
        method: 'PATCH'
    });
    if (!res.ok) {
        throw new Error('Failed to toggle task completion');
    }   
    return res.json();
}

