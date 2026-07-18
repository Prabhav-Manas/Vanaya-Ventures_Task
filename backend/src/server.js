require("dotenv").config();
const http=require("http");
const PORT=process.env.PORT || 8000;

const connectDB = require('./config/db');

const app=require('./app');

const startServer = async () => {
    await connectDB();

    const server = http.createServer(app);

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();