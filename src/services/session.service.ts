import prisma from "../config/prisma";

/**
 * Create a new session
 */
export const createSessionService = async (data: {
  doctorId: string;
  hospitalId: string;
  nurseId: string;
  patientCapacity: number;
  startTime: Date;
  endTime: Date;
  sessionType: string;
  location: string;
  hospitalName: string;
  notes?: string;
  scheduledAt?: Date;
}) => {
  // Validate required fields
  if (!data.doctorId) {
    throw new Error("Doctor ID is required");
  }
  if (!data.hospitalId) {
    throw new Error("Hospital ID is required");
  }
  if (!data.nurseId) {
    throw new Error("Nurse ID is required");
  }
  if (data.patientCapacity <= 0) {
    throw new Error("Patient capacity must be greater than 0");
  }
  if (new Date(data.startTime) >= new Date(data.endTime)) {
    throw new Error("Start time must be before end time");
  }

  // Verify doctor exists
  const doctor = await prisma.doctor.findUnique({
    where: { id: data.doctorId },
  });
  if (!doctor) {
    throw new Error("Doctor not found");
  }

  // Verify hospital exists - try by ID first, then by name
  let hospital = await prisma.hospital.findUnique({
    where: { id: data.hospitalId },
  });

  // If not found by ID, try to find by name
  if (!hospital && data.hospitalName) {
    hospital = await prisma.hospital.findFirst({
      where: { name: data.hospitalName },
    });
  }

  if (!hospital) {
    throw new Error("Hospital not found");
  }

  // Verify nurse exists - try by ID first, then find default/first available
  let nurse = await prisma.nurse_Detail.findUnique({
    where: { id: data.nurseId },
  });

  // If not found by ID, find first available nurse
  if (!nurse) {
    nurse = await prisma.nurse_Detail.findFirst({
      orderBy: { createdAt: 'asc' }
    });
  }

  if (!nurse) {
    throw new Error("Nurse not found");
  }

  // Create session
  const session = await prisma.session.create({
    data: {
      doctorId: doctor.id,
      hospitalId: hospital.id,
      nurseId: nurse.id,
      patientCapacity: data.patientCapacity,
      capacity: data.patientCapacity,
      startTime: new Date(data.startTime),
      endTime: new Date(data.endTime),
      sessionType: data.sessionType,
      location: data.location,
      hospitalName: data.hospitalName,
      scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : new Date(),
      status: "SCHEDULED",
    },
    include: {
      doctors: true,
      hospitals: true,
      nurse_details: true,
    },
  });

  return session;
};

/**
 * Get all sessions for a doctor (optionally filtered by date range)
 */
export const getSessionsByDoctorService = async (
  doctorId: string,
  filters?: {
    startDate?: Date;
    endDate?: Date;
  }
) => {
  const where: any = { doctorId };

  if (filters?.startDate || filters?.endDate) {
    where.startTime = {};
    if (filters.startDate) {
      where.startTime.$gte = new Date(filters.startDate);
    }
    if (filters.endDate) {
      where.startTime.$lte = new Date(filters.endDate);
    }
  }

  const sessions = await prisma.session.findMany({
    where,
    include: {
      doctors: true,
      hospitals: true,
      nurse_details: true,
      appointments: true,
    },
    orderBy: {
      startTime: "desc",
    },
  });

  return sessions;
};

/**
 * Get a single session by ID
 */
export const getSessionByIdService = async (sessionId: string) => {
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: {
      doctors: true,
      hospitals: true,
      nurse_details: true,
      appointments: true,
    },
  });

  if (!session) {
    throw new Error("Session not found");
  }

  return session;
};

/**
 * Update a session
 */
export const updateSessionService = async (
  sessionId: string,
  data: {
    patientCapacity?: number;
    startTime?: Date;
    endTime?: Date;
    sessionType?: string;
    location?: string;
    hospitalName?: string;
    notes?: string;
  }
) => {
  // Verify session exists
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
  });
  if (!session) {
    throw new Error("Session not found");
  }

  // Validate times if provided
  const startTime = data.startTime ? new Date(data.startTime) : session.startTime;
  const endTime = data.endTime ? new Date(data.endTime) : session.endTime;

  if (startTime >= endTime) {
    throw new Error("Start time must be before end time");
  }

  if (data.patientCapacity && data.patientCapacity <= 0) {
    throw new Error("Patient capacity must be greater than 0");
  }

  // Update session
  const updatedSession = await prisma.session.update({
    where: { id: sessionId },
    data: {
      ...(data.patientCapacity !== undefined && {
        patientCapacity: data.patientCapacity,
        capacity: data.patientCapacity,
      }),
      ...(data.startTime && { startTime: new Date(data.startTime) }),
      ...(data.endTime && { endTime: new Date(data.endTime) }),
      ...(data.sessionType && { sessionType: data.sessionType }),
      ...(data.location && { location: data.location }),
      ...(data.hospitalName && { hospitalName: data.hospitalName }),
    },
    include: {
      doctors: true,
      hospitals: true,
      nurse_details: true,
      appointments: true,
    },
  });

  return updatedSession;
};

/**
 * Delete a session (only if no appointments)
 */
export const deleteSessionService = async (sessionId: string) => {
  // Verify session exists
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: { appointments: true },
  });

  if (!session) {
    throw new Error("Session not found");
  }

  // Check if session has appointments
  if (session.appointments.length > 0) {
    throw new Error("Cannot delete session with appointments");
  }

  // Delete session
  await prisma.session.delete({
    where: { id: sessionId },
  });

  return { message: "Session deleted successfully" };
};

/**
 * Get current patient count for a session
 */
export const getSessionPatientCountService = async (sessionId: string) => {
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: {
      appointments: {
        where: {
          status: "CONFIRMED",
        },
      },
    },
  });

  if (!session) {
    throw new Error("Session not found");
  }

  return {
    sessionId,
    capacity: session.patientCapacity,
    bookedCount: session.appointments.length,
    availableSlots: session.patientCapacity - session.appointments.length,
  };
};
