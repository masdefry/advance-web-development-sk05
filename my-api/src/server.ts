import express from 'express';
import { ErrorMiddleware } from './middlewares/error.middleware';
import cors from 'cors';
import { AuthRouter } from './features/auth/auth.router';

const PORT: number = 8000;
const API_PREFIX: string = '/api/v1';
const app = express();

app.use(express.json());
app.use(cors());
app.use('/auth', AuthRouter); 
app.use(ErrorMiddleware);

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
