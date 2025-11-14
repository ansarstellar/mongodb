import mongoose, { get } from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGODB_URI || "mongodb://localhost/playground";

async function main() {
    try {
        await mongoose.connect(uri);
        console.log("Connected to MongoDB");
    } catch (err) {
        console.error("Could not connect to MongoDB:", err.message);
        process.exit(1);
    }
}

main();

const courseSchema = new mongoose.Schema({
    name: String,
    author: String,
    tags: [String],
    date: {
        type: Date,
        default: Date.now,
    },
    isPublished: Boolean,
});

const Course = mongoose.model("Course", courseSchema);

async function createCourse() {
    const course = new Course({
        name: "React Course",
        author: "Noora",
        tags: ["react", "frontend"],
        isPublished: false,
    });

    const result = await course.save();
    console.log(result);
}

async function getCourses() {
    const courses = await Course.find().sort({ name: 1 }).select({
        name: 1,
        tags: 1,
    });
    console.log(courses);
}

getCourses();
