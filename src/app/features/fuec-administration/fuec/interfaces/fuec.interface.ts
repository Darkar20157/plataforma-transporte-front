import { Provider } from "@angular/core";
import { Administrative } from "../../../third-party/administrative/interfaces/administrative.interface";
import { Owner } from "../../../third-party/owner/interfaces/owner.interface";
import { Vehicle } from "../../../vehicle-fleet-administration/vehicle/interfaces/vehicle.interfaces";
import { Contract } from "../../contract/interfaces/contract.interface";
import { Driver } from "../../../third-party/driver/interfaces/driver.interfaces";

export interface Fuec {
  id: number | null;
  fuec_cod_complete?: string | '';
  fuec_extract_nro?: string | '';
  registration_date?: Date | null;
  initial_date?: Date | null;
  end_date?: Date | null;
  origin?: string | '';
  destination?: string | '';
  route?: string | '';
  trajectory?: string | '';
  contract: Contract | null;
  vehicle: Vehicle | null;
}
