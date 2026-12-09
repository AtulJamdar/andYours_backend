import express from 'express';
import cors from 'cors';
import categoriesRouter from './routes/categories.routes.js';

const app = express();
app.use(express.json());
app.use(cors());

app.get('/api/health', (req, res) => {
    return res.status(200).json({ status: 'ok' });
});

app.use('/api/categories', categoriesRouter);

// Order matters: routes first, then 404, then the error handler.
app.use((req, res) => {
    return res.status(404).json({ error: 'Not found' });
});

// 4 parameters = Express treats this as the error handler.
// The real error is logged here only; the browser gets a plain message.
app.use((err, req, res, next) => {
    console.error(err);
    return res.status(500).json({ error: 'Something went wrong' });
});

export default app;
