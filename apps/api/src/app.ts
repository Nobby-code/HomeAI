import express from 'express';
import cors from 'cors'
import morgan from 'morgan';
import helmet from "helmet";

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to HomeAI API",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "HomeAI API is running",
  });
});


export default app;