import express from 'express';
import routes from './routes';
import { connectToDB } from './config/database';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './docs/swagger';

const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());
app.use('/api', routes);


const initializeSwagger = () => {
    app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec)); 
}

const startServer = async () => {
  await connectToDB();
  initializeSwagger();
  app.listen(PORT, () => {
    console.log(`Server execute on http://localhost:${PORT} ✅`);
    console.log(`Docs on http://localhost:${PORT}/api/docs`);
  });
};
startServer().catch((err) => {
  console.error("Error to start server ❌:", err);
});

