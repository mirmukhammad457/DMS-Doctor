export interface Procedure {
    id: number;
    name: string;
}

export interface Treatment {
    id: string;
    appointmentId: string;
    procedureName: string;
    toothNumber: number;
    createdDate: string;
    procedure: Procedure;
}

export type UpdateTreatment = Partial<Treatment> 

export interface Appointment {
    id: string;
    patientFirstName: string;
    patientLastName: string;
    appointmentDate: string;
}

export type ToothStatus = "default" | "selected" | "treated";
