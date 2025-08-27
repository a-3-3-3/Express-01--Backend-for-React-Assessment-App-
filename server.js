import express from "express";
import cors from 'cors';
import dotenv from "dotenv"
import apiRoutes from "./api/v1/members.js"
import { connectMongo } from "./config/mongo.js";

dotenv.config();

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173"
  ]
};

// Middleware
app.use(cors(corsOptions)); // CORS for browser
app.use(express.json()); // Transform JSON file into JavaScript Object

app.use("/", apiRoutes);

// Route 1 to handle GET requests
// app.get("/", (req, res) => {
//   res.send("Hello React, I am your server!");
// });
app.use((req, res, next) => {
  const error = new Error("Not Found...");
  error.status = 404;
  return next(error);
})

// Mockup database
// let members = [];
// Route 2 (endpoint) to handle POST requests to create a new member
// app.post("/members", (req, res) => {
//   const { name, lastname, position } = req.body;
//   const NewMember = {
//     id: String(members.length + 1),
//     name: name,
//     lastname: lastname,
//     position: position,
//   };

//   members.push(NewMember);
//   res.status(201).json(NewMember);
// });

// Route 3 (endpoint) to handle GET requests to read members
// app.get("/members", (req, res) => {
//   res.status(200).json(members);
// });

// app.delete("/members/:id", (req, res) => {
//   const { id } = req.params;

//   const index = members.findIndex((member) => member.id === id);
//   if (index === -1) {
//     return res.status(404).json({ error: "Member not found" });
//   }

//   members.splice(index, 1);
//   res.status(204).send();
// });

// app.get("/members/:id", (req, res) => {
//   const { id } = req.params;
//   const member = members.find((m) => m.id === id);

//   if (!member) {
//     return res.status(404).json({ error: "Member not found" });
//   }

//   res.status(200).json(member);
// });

// Route 4 to handle DELETE requests to delete member
// app.delete("/members/:id", (req, res) => {
//   const memberId = req.params.id;
//   const memberIndex = members.findIndex((member) => member.id === memberId)
//   if(memberIndex !== -1) {
//     members.splice(memberIndex, 1);
//     res.status(200).send(`Member with ID ${memberIndex + 1} deleted!`);
//   } else {
//     res.status(404).send("Member not found.");
//   }
// });

// Route 5 to handle PUT requests to update a member
// app.put("/members/:id", (req, res) => { 
//   const memberId = req.params.id;
//   const { name, lastname, position } = req.body;
//   const member = members.find((m) => m.id === memberId);
//   if(member) {
//     if(name !== undefined) {
//       member.name = name;
//     };
//     if(lastname !== undefined) {
//       member.lastname = lastname;
//     };
//     if(position !== undefined) {
//       member.position = position;
//     };
//     res.status(200).json(member);
//   } else {
//     res.status(404).send("Member not found.");
//   }
//  });

//Centralized error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  })
})

const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server listening on port ${PORT} ✅ 🙌`);
// });
(async () => {
  try {
    await connectMongo()
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} ✅ 🙌`);
    });
  } catch (err) {
    console.error("❌ Startup error: ",err);
    process.exit(1);
  }
})();
