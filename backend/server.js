import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import petsRouter from './routes/pets.js';
import messagesRouter from './routes/messages.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/pets', petsRouter);
app.use('/api/messages', messagesRouter);

app.get('/', (req, res) => {
    res.send('Paw-some Friends Backend is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
