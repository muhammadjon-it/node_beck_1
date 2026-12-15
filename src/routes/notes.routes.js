import { Router } from "express";
import { readNotes, saveNotes } from "../store.js";

const router = Router();

// GET

router.get("/", async (req, res) => {
  const notes = await readNotes();
  res.json(notes);
});

// GET BY ID

router.get("/:id", async (req, res) => {
  const notes = await readNotes();
  const id = Number(req.params.id);
  const note = notes.find((e) => e.id === id);
  res.json(note);
});

// POST

router.post("/", async (req, res) => {
  const notes = await readNotes();
  const newNote = {
    id: Date.now(),
    ...req.body,
  };
  notes.push(newNote);
  await saveNotes(notes);
  res.status(201).json(newNote);
});

// DELETE

router.delete("/:id", async (req, res) => {
  const notes = await readNotes();
  const id = Number(req.params.id);
  const result = notes.filter((el) => el.id !== id);
  await saveNotes(result);
  res.json(result);
});

// PUT

router.put("/:id", async (req, res) => {
  const notes = await readNotes();
  const id = Number(req.params.id);
  const result = notes.map((el) =>
    el.id === id ? { ...el, ...req.body, id } : el,
  );
  await saveNotes(result);
  res.json(result);
});

// PATCH

router.patch("/:id", async (req, res) => {
  const notes = await readNotes();
  const id = Number(req.params.id);
  const result = notes.map((el) =>
    el.id === id ? { ...el, status: req.body.status } : el,
  );
  await saveNotes(result);
  res.json(result);
});

export default router;
