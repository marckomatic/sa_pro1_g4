import express from 'express';
import cors from 'cors';
import { mountSwagger } from './swagger.js';
import { router as genres } from './routes/genres.js';
import { router as contents } from './routes/contents.js';
import { router as catalog } from './routes/catalog.js';
import profileLists from './routes/profileLists.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

app.use('/genres', genres);
app.use('/contents', contents);
app.use('/catalog', catalog);
app.use('/', profileLists);

mountSwagger(app); // => /docs

const port = Number(process.env.PORT || 4003);
app.listen(port, () => console.log(`Content Service running on :${port}`));






//app.listen(3002);
