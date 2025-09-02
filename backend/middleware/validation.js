//Task Moudle{ id:number, title:string, description:string, copmleted:boolean, createdAt:Date, priority:'low'|'medium'|'high' }


function validateTask (req, res, next){
    const { title, description, completed,createdAt, priority } = req.body;
    if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
    }
    if (typeof description !== 'string' || description.trim() === '') {
        return res.status(400).json({ error: 'Description is required and must be a non-empty string' });
    }
    if (typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'Completed must be a boolean' });
    }
    if (!['low', 'medium', 'high'].includes(priority)) {
        return res.status(400).json({ error: "Priority must be one of 'low', 'medium', or 'high'" });
    }    

    next();
}

module.exports = { validateTask };
