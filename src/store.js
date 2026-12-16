import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../notes.json", import.meta.url);

export async function readNotes() {
  const data = await readFile(file, "utf-8");

  return JSON.parse(data);
}

export async function saveNotes(notes) {
  await writeFile(file, JSON.stringify(notes, null, 2));
}