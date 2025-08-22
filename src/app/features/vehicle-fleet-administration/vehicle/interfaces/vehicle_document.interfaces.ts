import { VehicleDocumentType } from "./enums/VehicleDocumentType";
import { Vehicle } from "./vehicle.interfaces";

export interface VehicleDocument {
    id: number | null;
    registration_date?: Date | null;
    expedition_date?: Date | null;
    operation_card_nro?: number | null;
    effective_start_date?: Date | null;
    effective_end_date?: Date | null;
    date_all_documents?: Date | null;

    vehicle_document_type?: VehicleDocumentType | null;

    url?: string | null;
    filename?: string | null;
    file_type?: string | null;
    file_size?: number | null;

    vehicle?: Vehicle;
}