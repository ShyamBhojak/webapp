const { default: mongoose, mongo } = require("mongoose");
mongoURI = 'mongodb+srv://metrofoods:metrofoods2025@cluster0.s7ezvwy.mongodb.net/metrofoods'
const mongodb = async() => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB successfully");
        const fetched_data = mongoose.connection.collection("fooddata");
        const data = await fetched_data.find({}).toArray();
        global.fooddata = data;

        const foodCategory = mongoose.connection.collection("foodcategory")
        const categoryData = await foodCategory.find({}).toArray();
        global.foodcategory = categoryData;
        console.log(global.foodcategory);
    } catch (err) {
        console.error("Error connecting to MongoDB:", err);
    }
};

module.exports = mongodb;