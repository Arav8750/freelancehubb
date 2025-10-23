require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // for your HTML files

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection failed:", err));

// Schemas
const jobSchema = new mongoose.Schema({
  title: String,
  description: String,
  budget: String,
  hours: String,
});

const freelancerSchema = new mongoose.Schema({
  name: String,
  skills: String,
  rate: String,
  experience: String,
});

// Models
const Job = mongoose.model("Job", jobSchema);
const Freelancer = mongoose.model("Freelancer", freelancerSchema);

// Routes — JOBS CRUD
app.get("/api/jobs", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

app.post("/api/jobs", async (req, res) => {
  const job = new Job(req.body);
  await job.save();
  res.json(job);
});

app.put("/api/jobs/:id", async (req, res) => {
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(job);
});

app.delete("/api/jobs/:id", async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// Routes — FREELANCERS CRUD
app.get("/api/freelancers", async (req, res) => {
  const freelancers = await Freelancer.find();
  res.json(freelancers);
});

app.post("/api/freelancers", async (req, res) => {
  const freelancer = new Freelancer(req.body);
  await freelancer.save();
  res.json(freelancer);
});

app.put("/api/freelancers/:id", async (req, res) => {
  const freelancer = await Freelancer.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(freelancer);
});

app.delete("/api/freelancers/:id", async (req, res) => {
  await Freelancer.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
