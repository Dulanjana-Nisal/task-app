const fs = require('fs');
const path = require('path');
const pool = require('./index.ts');

const dir = path.join(__dirname, 'schema');

async function init() {
    const files: string[] = (await fs.promises.readdir(dir)).sort();

    try {
        for (const file of files) {
            const filePath = path.join(dir, file);
            const query = await fs.promises.readFile(filePath, 'utf8');

            await pool.query(query);
            console.log('Created', file);
        }
    }
    catch (err) {
        console.error('Schema creation error: ', err);
        process.exitCode = 1;
    }
    finally {
        await pool.end();
    }
}

init();