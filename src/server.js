import app from './app.js';
import InitDb from './db/db.js';

const port = process.env.PORT || 4000;
let dbConnected = false;

async function ensureDb() {
  if (!dbConnected) {
    await InitDb();
    dbConnected = true;
  }
}

// Vercel-এর জন্য
export default async function handler(req, res) {
  try {
    await ensureDb();
    return app(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
}

// লোকালি চালানোর জন্য
if (!process.env.VERCEL) {
  ensureDb().then(() => {
    app.listen(port, () => console.log(`Running on ${port}`));
  });
}