const redis = require("redis");

const redisClient = redis.createClient({
    url: process.env.REDIS_URL,
    socket: {
        connectTimeout: 10000,
        reconnectStrategy: false
    }
});

redisClient.on("connect", () => {
    console.log("Redis socket connected");
});

redisClient.on("ready", () => {
    console.log("Redis is ready");
});

redisClient.on("error", (err) => {
    console.error("Redis Error:", err.message);
});

const connectRedis = async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
};

module.exports = { redisClient, connectRedis };
