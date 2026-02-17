const mongoose = require('mongoose');
const express = require('express')
const connectDb = require('./middleWare/DB')
const userRoutes = require('./routes/userRoutes')
const productRoutes = require('./routes/productRoutes')
const cartRoutes = require('./routes/cartRoutes')
const orderRoutes = require('./routes/orderRoutes')
const {swaggerDocs} = require('./config/swagger')


const app = express();
swaggerDocs(app);

connectDb();

app.use(express.json())

app.use("/user", userRoutes)
app.use("/product", productRoutes)
app.use("/cart", cartRoutes)
app.use("/order",orderRoutes)


app.listen(3002, () => {
    console.log(`server started at 3002`)
})