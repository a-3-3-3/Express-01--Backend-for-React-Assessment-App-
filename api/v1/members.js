import express from 'express';
import { createMember, deleteMember, editMember, getMember } from './controllers/memberController.js';

const router = express.Router();

router.get("/", (req, res, next) => {
  try {
    res.status(200).send("Hello! this is an Express API server for a Members router build with React .");
  } catch (err) {
    next(err);
  }
});

router.post("/members", createMember);

router.get("/members", getMember);

router.delete("/members/:id", deleteMember)

router.put("/members/:id", editMember)

export default router;