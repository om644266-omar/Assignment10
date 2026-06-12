import { Router } from "express";
import { craeteNote, replaceNote, updateNote , updateAllNote, deleteNote, getUserNotes, getNoteById, getNoteByContent, getNotesWithUser, aggregateNotes, deleteAllNotes } from "./note.services.js";

const router = Router()

router.post('/',craeteNote)
router.patch('/all', updateAllNote)
router.get('/content/:content', getNoteByContent);
router.get('/note-with-user', getNotesWithUser);
router.get('/', getUserNotes);
router.get('/', aggregateNotes);
router.delete("/:userId", deleteAllNotes);
router.patch('/:noteId', updateNote);
router.put('/:noteId', replaceNote)
router.delete('/:noteId', deleteNote);
router.get('/:noteId', getNoteById);
export default router