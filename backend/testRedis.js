
const { createClient } = require("redis");
require("dotenv").config();

async function testRedis() {
    const client = createClient({
        url: process.env.REDI_URL
    });

    client.on("error", (err) => {
        console.log("Redis Error:", err);
    });

    try {
        await client.connect();

        console.log("Redis Connected Successfully!");

        await client.set("username", "Arul");

        console.log("Data Stored Successfully!");

        const result = await client.get("username");

        console.log("Retrieved Data:", result);

        console.log("PING Response:", await client.ping());

        await client.quit();

    } catch (error) {
        console.log("Test Failed:", error.message);
    }
}

testRedis();
