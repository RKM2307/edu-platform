import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: String,
  content: String,
  videoUrl: String
});

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  lessons: [lessonSchema]
}, { timestamps: true });

export default mongoose.model("Course", courseSchema);
