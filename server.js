import express from "express";
import cors from 'cors';

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173"
  ]
};

// Middleware
app.use(cors(corsOptions)); // CORS for browser
app.use(express.json()); // Transform JSON file into JavaScript Object

// Route 1 to handle GET requests
app.get("/", (req, res) => {
  res.send("Hello React, I am your server!");
});

// Mockup database
let members = [];
// Route 2 (endpoint) to handle POST requests to create a new member
app.post("/members", (req, res) => {
  const { name, lastname, position } = req.body;
  const NewMember = {
    id: String(members.length + 1),
    name: name,
    lastname: lastname,
    position: position,
  };

  members.push(NewMember);
  res.status(201).json(NewMember);
});

// Route 3 (endpoint) to handle GET requests to read members
app.get("/members", (req, res) => {
  res.status(200).json(members);
});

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
app.delete("/members/:id", (req, res) => {
  const memberId = req.params.id;
  const memberIndex = members.findIndex((member) => member.id === memberId)
  if(memberIndex !== -1) {
    members.splice(memberIndex, 1);
    res.status(200).send(`Member with ID ${memberIndex + 1} deleted!`);
  } else {
    res.status(404).send("Member not found.");
  }
});

// Route 5 to handle PUT requests to update a member
app.put("/members/:id", (req, res) => { 
  const memberId = req.params.id;
  const { name, lastname, position } = req.body;
  const member = members.find((m) => m.id === memberId);
  if(member) {
    if(name !== undefined) {
      member.name = name;
    };
    if(lastname !== undefined) {
      member.lastname = lastname;
    };
    if(position !== undefined) {
      member.position = position;
    };
    res.status(200).json(member);
  } else {
    res.status(404).send("Member not found.");
  }
 });

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT} ✅ 🙌`);
});
