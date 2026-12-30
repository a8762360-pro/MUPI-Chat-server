import app from './app.js';
import InitDb from './db/db.js';
import connectToMongoDB from './db/db.js';

const port = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await InitDb();
        console.log("start server");
        app.listen(port, () => {
            console.log(`Example app listening on port ${port}`)
        })
    } catch (error) {
        console.log("failed run the server");

    }
}

startServer();