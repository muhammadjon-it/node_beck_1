import { readFile, writeFile } from "node:fs/promises";

const FILE = "notes.json";

export async function readNotes() {
  const data = await readFile(FILE, "utf-8");
  return JSON.parse(data);
}

export async function saveNotes(notes) {
  await writeFile(FILE, JSON.stringify(notes, null, 2));
}