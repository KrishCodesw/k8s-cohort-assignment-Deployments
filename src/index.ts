import  express  from "express";
import {Pool} from "pg"
import { Request,Response } from "express";

const app=express();

const port =3000;

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'postgres',
  password: process.env.DB_PASSWORD as string, // Explicit cast
  port: Number(process.env.DB_PORT) || 5432,
});

app.get('/', async  (req: Request, res: Response)  => {
  try {
    const result = await pool.query('SELECT NOW() as current_time');
    
    res.json({
      status: 'success',
      message: 'Connected to Postgres!',
      dbTime: result.rows[0].current_time
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({
      status: 'error',
      message: 'Could not connect to database',
      error: err.message
    });
  }
});

// 3. Start the Web Server
app.listen(port, () => {
  console.log(`TypeScript app listening on port ${port}`);
});