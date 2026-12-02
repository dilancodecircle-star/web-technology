const fs = require('fs').promises;

async function readFile() {

    try {
        const data = await fs.readFile('data.txt', 'utf8');
        console.log(data);
    } catch (error) {
        console.log(error);
    }

}
async function run() {
    console.log("start");
    await readFile();
    console.log("end");
}
run();
