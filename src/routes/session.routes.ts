import { Router } from "express";
import {
  createSession,
  listSessions,
  getSession,
  updateSession,
  deleteSession,
  getSessionPatientCount,
} from "../controllers/session.controller";

const router = Router();

// CREATE SESSION
router.post("/", createSession);

// LIST ALL SESSIONS (Filter by doctorId required)
router.get("/", listSessions);

// GET PATIENT COUNT FOR SESSION
router.get("/:id/patient-count", getSessionPatientCount);

// GET SESSION BY ID
router.get("/:id", getSession);

// UPDATE SESSION
router.put("/:id", updateSession);

// DELETE SESSION
router.delete("/:id", deleteSession);

export default router;
