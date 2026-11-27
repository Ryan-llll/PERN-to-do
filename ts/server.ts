import express from 'express';
import type { Request, Response } from 'express';

const app = express();
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Server is running!');
});

app.listen(3000, () => {
  console.log('Listening on http://localhost:3000');
});