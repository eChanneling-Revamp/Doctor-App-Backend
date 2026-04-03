

import { Request, Response } from "express";
import {
  createSessionService,
  getSessionsByDoctorService,
  getSessionByIdService,
  updateSessionService,
  deleteSessionService,
  getSessionPatientCountService,
} from "../services/session.service";

// ================= CREATE SESSION =================
export async function createSession(req: Request, res: Response) {
  try {
    const {
      doctorId,
      hospitalId,
      nurseId,
      hospitalName,
      patientCapacity,
      startTime,
      endTime,
      sessionType,
      location,
      notes,
      scheduledAt,
    } = req.body;

    // Validate required fields
    if (!doctorId) {
      return res.status(400).json({ error: "Doctor ID is required" });
    }
    if (!hospitalId) {
      return res.status(400).json({ error: "Hospital ID is required" });
    }
    if (!nurseId) {
      return res.status(400).json({ error: "Nurse ID is required" });
    }
    if (!patientCapacity || patientCapacity <= 0) {
      return res.status(400).json({ error: "Patient capacity must be greater than 0" });
    }
    if (!startTime || !endTime) {
      return res.status(400).json({ error: "Start time and end time are required" });
    }
    if (!sessionType) {
      return res.status(400).json({ error: "Session type is required" });
    }
    if (!location && !hospitalName) {
      return res.status(400).json({ error: "Location or hospital name is required" });
    }

    const session = await createSessionService({
      doctorId,
      hospitalId,
      nurseId,
      patientCapacity,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      sessionType,
      location,
      hospitalName,
      notes,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
    });

    res.status(201).json({
      success: true,
      message: "Session created successfully",
      data: session,
    });
  } catch (error: any) {
    console.error("Error creating session:", error);
    res.status(400).json({
      success: false,
      error: error.message || "Failed to create session",
    });
  }
}

// ================= LIST SESSIONS FOR DOCTOR =================
export async function listSessions(req: Request, res: Response) {
  try {
    const { doctorId, startDate, endDate } = req.query;

    if (!doctorId) {
      return res.status(400).json({ error: "Doctor ID is required" });
    }

    const sessions = await getSessionsByDoctorService(
      String(doctorId),
      {
        startDate: startDate ? new Date(String(startDate)) : undefined,
        endDate: endDate ? new Date(String(endDate)) : undefined,
      }
    );

    res.json({
      success: true,
      data: sessions,
      count: sessions.length,
    });
  } catch (error: any) {
    console.error("Error listing sessions:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to list sessions",
    });
  }
}

// ================= GET SESSION BY ID =================
export async function getSession(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const session = await getSessionByIdService(id);

    res.json({
      success: true,
      data: session,
    });
  } catch (error: any) {
    console.error("Error getting session:", error);
    res.status(404).json({
      success: false,
      error: error.message || "Session not found",
    });
  }
}

// ================= GET SESSION PATIENT COUNT =================
export async function getSessionPatientCount(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const count = await getSessionPatientCountService(id);

    res.json({
      success: true,
      data: count,
    });
  } catch (error: any) {
    console.error("Error getting session count:", error);
    res.status(404).json({
      success: false,
      error: error.message || "Session not found",
    });
  }
}

// ================= UPDATE SESSION =================
export async function updateSession(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const {
      patientCapacity,
      startTime,
      endTime,
      sessionType,
      location,
      hospitalName,
      notes,
    } = req.body;

    const session = await updateSessionService(id, {
      patientCapacity,
      startTime: startTime ? new Date(startTime) : undefined,
      endTime: endTime ? new Date(endTime) : undefined,
      sessionType,
      location,
      hospitalName,
      notes,
    });

    res.json({
      success: true,
      message: "Session updated successfully",
      data: session,
    });
  } catch (error: any) {
    console.error("Error updating session:", error);
    res.status(400).json({
      success: false,
      error: error.message || "Failed to update session",
    });
  }
}

// ================= DELETE SESSION =================
export async function deleteSession(req: Request, res: Response) {
  try {
    const { id } = req.params;

    await deleteSessionService(id);

    res.json({
      success: true,
      message: "Session deleted successfully",
    });
  } catch (error: any) {
    console.error("Error deleting session:", error);
    res.status(400).json({
      success: false,
      error: error.message || "Failed to delete session",
    });
  }
}
