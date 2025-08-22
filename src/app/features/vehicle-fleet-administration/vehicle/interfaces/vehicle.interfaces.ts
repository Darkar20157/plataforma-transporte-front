import { Administrative } from "../../../third-party/administrative/interfaces/administrative.interface";
import { Owner } from "../../../third-party/owner/interfaces/owner.interface";
import { Driver } from "../../../third-party/driver/interfaces/driver.interfaces";
import { VehicleDocument } from "./vehicle_document.interfaces";
import { Provider } from "../../../third-party/provider/interfaces/provider.interface";

export interface Vehicle {
    id: number | null;
    state: boolean;
    movil: string;
    plate: string;
    mileage: number;
    brand: string;
    line: string;
    model: string;
    cylinder: string;
    color: string;
    service: string;
    vehicle_class: string;
    body_type: string;
    engine_type: string;
    passengers: string;
    number_motor: string;
    number_chasis: string;
    date_mileage: Date;
    owner: Owner;
    administrative: Administrative;
    provider: Provider;
    vehicles_drivers: Driver[];
    vehicle_documents?: VehicleDocument[]
}