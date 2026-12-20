<<<<<<< HEAD
const redis = require("redis");
const redisClient = redis.createClient({url: process.env.REDIS_URL,socket: {connectTimeout: 10000}});
redisClient.on("connect", () => {console.log("Redis socket connected");});
redisClient.on("ready", () => {console.log("Redis is ready");});
redisClient.on("error", (err) => {console.error("Redis Error:", err.message);});
const connectRedis = async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
};
module.exports = {redisClient,connectRedis};
=======

const { createClient } = require("redis");

const redisClient = createClient({
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
        tls: true
    }
});

redisClient.on("error", (err) => {
    console.log("Redis Error:", err);
});

const connectRedis = async () => {
    await redisClient.connect();
    console.log("Redis Connected Successfully");
};

module.exports = { redisClient, connectRedis };
>>>>>>> 804e5c37ea41b02d7ee86215873bb2e7638033ec
