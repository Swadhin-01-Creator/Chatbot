// import express from "express";
// import cors from "cors";
// import Groq from "groq-sdk";

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Initialize Groq client
// const groq = new Groq({
//   apiKey: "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",
// });

// // Chat API endpoint
// app.post("/chat", async (req, res) => {
//   try {
//     const userMessage = req.body.message;

//     const response = await groq.chat.completions.create({
//       model: "llama-3.1-8b-instant",
//       messages: [
//         { role: "system", content: "You are a helpful assistant." },
//         { role: "user", content: userMessage },
//       ],
//       temperature: 0.7,
//       max_tokens: 200,
//     });

//     res.json({
//       reply: response.choices[0].message.content,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Something went wrong" });
//   }
// });

// // Start server
// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });



import express from "express";
import cors from "cors";
import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Groq client using .env
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Chat API endpoint
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    res.json({
      reply: response.choices[0].message.content,
    });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});