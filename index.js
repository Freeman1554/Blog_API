const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');
const connectDB = require('./database/connectDB.js');
const logRequest = require('./middlewares/loggers.js')
const errorHandler = require('./middlewares/errorHandler.js')
const path = require('path')
const ArticleRoutes = require('./routes/articleRoutes.js')
const CommentRoutes = require('./routes/commentRoute.js')
const UserRoutes = require('./routes/userRoute.js')



dotenv.config();
const app = express();
connectDB();


app.use(express.json());
app.use(cors({
    origin: '*',
    methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type"]
}))
app.use(logRequest)

PORT = process.env.PORT || 3000

app.use("/public", express.static(path.join(__dirname, "public")));

app.use('/api', ArticleRoutes)
app.use('/api', CommentRoutes)
app.use('/api/users', UserRoutes)





app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`)
})
