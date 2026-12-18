const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(
            process.env.MONGODB_URI,
            {
                serverSelectionTimeoutMS: 10000
            }
        );

        console.log("MongoDB Connected:", connection.connection.host);

    } catch (error) {
        console.log("\nMongoDB Connection Diagnostics");
        console.log("Error Name:", error.name);
        console.log("Error Message:", error.message);

        if (error.reason && error.reason.servers) {
            for (const [address, server] of error.reason.servers) {
                console.log("Server:", address);
                console.log("Server Error:", server.error?.message || "No additional details");
            }
        }

        process.exit(1);
    }
};

module.exports = connectDB;