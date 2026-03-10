export interface CreateTreatmentDto {
    appointmentId: string;
    procedureId: number;
    toothNumber: number;
}

export interface UpdateTreatmentDto {
    procedureId?: number;
    toothNumber?: number;
}
