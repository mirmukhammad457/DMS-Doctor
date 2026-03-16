export type AppointmentStatus = "PENDING" | "CONFIRMED" | "REJECTED" | "DONE";

export interface Appointment {
    id: string;
    appointmentDate: string;
    startTime: string;
    endTime: string;
    patientFirstName: string;
    patientLastName: string;
    patientPhoneNumber: string;
    doctorId: string;
    clinicId: string;
    status: AppointmentStatus;
    note: string | null;
    createdDate: string;
    updatedDate: string;
}

export interface UpdateAppointmentStatusPayload {
    status: AppointmentStatus;
    note?: string;
}

export interface GetAppointmentsParams {
    status?: AppointmentStatus;
    page?: number;
    limit?: number;
}
