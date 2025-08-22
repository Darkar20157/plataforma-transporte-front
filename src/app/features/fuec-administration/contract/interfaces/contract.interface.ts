import { Administrative } from "../../../third-party/administrative/interfaces/administrative.interface";
import { Client } from "../../../third-party/client/interfaces/client.interface";
import { TypeContracts } from "./enums/TypeContracts";

export interface Contract {
  id: number | null;
  contract_nro?: string | '';
  internal_number_contract?: string | null;
  type_contract: TypeContracts;
  registration_date: Date | null;
  initial_date: Date | null;
  end_date: Date | null;
  object_contract: string;
  client: Client | null;
  administrative: Administrative | null;
}
