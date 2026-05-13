import readline from "readline";
import { logger } from "../middleware/Logger.js"; 

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const user = {};

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

export async function fetchUserData() {
    try {
        logger.debug("Prompting user for input details...");
        user.username = await ask('Enter your name: ');
        user.email = await ask('Enter your email: ');
        user.password = await ask("Enter your password: ");
        user.role = await ask("Enter your role: ");
        user.birthDate = await ask("Enter your birth date: ");
        user.createdAt = new Date();   
        
        rl.close();
        logger.debug("User input collection finished successfully.");
        return user;
    } catch (error) {
        logger.error(`Error occurred while fetching data: ${error.message}`);
    }
}
