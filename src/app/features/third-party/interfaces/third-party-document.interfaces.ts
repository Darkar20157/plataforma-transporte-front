import { DocumentType } from "./enums/DocumentType";

export interface ThirdPartyDocument {
    category_license: string;
    driving_license_number: string;
    expiration_date?: Date;
    consultation_date?: Date;
    payment_period_date?: Date;
    document_type?: DocumentType;
    url?: string;
    filename?: string;
    file_type?: string;
    file_size?: number;
}