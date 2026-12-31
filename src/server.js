import app from './app.js';
import InitDb from './db/db.js';

const port = process.env.PORT || 4000;
let dbPromise;

export async function ensureDb() {
    if (!dbPromise) {
        dbPromise = InitDb().catch((err) => {
            dbPromise = null;
            throw err;
        });
    }
    return dbPromise;
}

if (!process.env.VERCEL) {
    ensureDb()
        .then(() => {
            app.listen(port, () => {
                console.log(`Example app listening on port ${port}`);
            });
        })
        .catch((error) => {
            console.error('Failed to run the server:', error);
        });
}

export default async function handler(req, res) {
    try {
        await ensureDb();
        return app(req, res);
    } catch (error) {
        console.error('Serverless init error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}