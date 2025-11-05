const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = "mongodb+srv://chetan:baliga@cluster.ml1snpw.mongodb.net/?appName=cluster";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function connectDB() {
  await client.connect();
  console.log("✅ Connected to MongoDB!");
}

async function addProfessors() {
  try {
    const db = client.db("college"); // ✅ must match exactly what you see in Atlas
    const professors = db.collection("professors");

    const dummyProfessors = [
      {
        name: "Chetan",
        age: 19,
        phone: 9740248356,
        skills: ["JavaScript", "Node.js"],
        department: "ISE",
        salary: 100000
      },
      {
        name: "Ananya",
        age: 28,
        phone: 9876543210,
        skills: ["Python", "Data Science"],
        department: "CSE",
        salary: 95000
      },
      {
        name: "Rahul",
        age: 35,
        phone: 9123456789,
        skills: ["AI", "Machine Learning"],
        department: "ECE",
        salary: 120000
      }
    ];

    const result = await professors.insertMany(dummyProfessors);
    console.log(`✅ Inserted ${result.insertedCount} professors`);
  } catch (error) {
    console.error("❌ Error inserting:", error.message);
  }
}

// Run it
connectDB().then(() => addProfessors());
