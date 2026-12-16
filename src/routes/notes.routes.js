import { Router } from "express";
import { readNotes, saveNotes } from "../store.js";
import { validateNote } from "../middlewares/validate.js";

const router = Router();

// GET ALL

router.get("/", async (req, res) => {
  const notes = await readNotes();
  res.json(notes);
});

// GET BY ID

router.get("/:id", async (req, res) => {
  const notes = await readNotes();
  const id = Number(req.params.id);

  const note = notes.find((el) => el.id === id);

  if (!note) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(note);
});

// POST

router.post("/", validateNote, async (req, res) => {
  const notes = await readNotes();

  const newNote = {
    ...req.body,
    id: Date.now(),
  };

  notes.push(newNote);
  await saveNotes(notes);

  res.status(201).json(newNote);
});

// PUT

router.put("/:id", validateNote, async (req, res) => {
  const notes = await readNotes();
  const id = Number(req.params.id);

  const result = notes.map((el) => (el.id === id ? { ...req.body, id } : el));

  await saveNotes(result);
  res.json(result);
});

// PATCH

router.patch("/:id", async (req, res) => {
  const notes = await readNotes();
  const id = Number(req.params.id);

  if (typeof req.body?.status !== "boolean") {
    return res.status(400).json({ message: "Invalid status" });
  }

  const result = notes.map((el) =>
    el.id === id ? { ...el, status: req.body.status } : el,
  );

  await saveNotes(result);
  res.json(result);
});

// DELETE

router.delete("/:id", async (req, res) => {
  const notes = await readNotes();
  const id = Number(req.params.id);

  const result = notes.filter((el) => el.id !== id);

  await saveNotes(result);
  res.json(result);
});

export default router;
