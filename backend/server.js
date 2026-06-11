import express from 'express';
import dotenv from 'dotenv';
import connectDb from './utils/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
const app = express();
const PORT = process.env.PORT || 5000;
dotenv.config();


//middleware
app.use(express.json());


app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

app.post('/test', (req, res) => {
  console.log(req.body);
  res.json(req.body);
});

//using routes
app.use("/api/user", userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products',productRoutes);
app.use('/api/cart', cartRoutes);

connectDb().then(()=>{
    app.listen(PORT, ()=>{
        console.log(`Server is running on port: ${PORT}`);
    });
}).catch((err)=>{
    console.error('Failed to connect to mongo db', err);
    process.exit(1);
});

app.get('/', (req,res)=>{
    res.send("Hello Eiffa from server");
});