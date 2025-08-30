/*import mongoose from 'mongoose';

const url = process.env.MONGODB_URI ?? '';
const connectDB = async () => {
    try {
        await mongoose.connect(url, {
           
        });
        console.log('Database is connected');
    } catch (err) {
        console.error('Error connecting to the database:', err);
        process.exit(1);
    }
};
*/
import  mongoose from 'mongoose';

const MONGO_DB_URI = process.env.MONGO_URI!;
const MONGO_DB_NAME = process.env.MONGO_DB || "romi-interview";

export async function connectToDB(): Promise<void> {
  if (!MONGO_DB_URI) throw new Error("MONGO_URI no está definido");

  mongoose.connection.on("error", (err) => {
    console.error("Mongo connection error:", err);
  });
  mongoose.connection.on("disconnected", () => {
    console.error("Mongo disconnected");
  });

  await mongoose.connect(MONGO_DB_URI, {dbName: MONGO_DB_NAME});

  console.log(` MongoDB conectado (DB: ${mongoose.connection.name}) ✅`);
}