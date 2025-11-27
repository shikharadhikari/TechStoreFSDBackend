const express = require('express');
const morgan = require('morgan');
const productRouter = require('../routes/productRoutes');
const userRouter = require('../routes/userRoutes');
const orderRouter = require('../routes/orderRoutes');

const app = express();
app.use(morgan("dev"));

app.get('/', (req,res)=>{
    res.send("Welcome to TechStore");
})

app.use('/api/products', productRouter);
app.use('/api/users', userRouter);
app.use('/api/orders', orderRouter);

app.use((req,res) =>{
    res.status(404).send("Page not found")
})

module.exports = app;