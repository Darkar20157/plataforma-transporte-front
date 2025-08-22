import { ThirdParty } from "../../interfaces/third-party.interfaces";
import { TypeProvider } from "./enums/TypeProvider";

export interface Provider {
    id: number | null;
    state: boolean;
    type_provider: TypeProvider;
    third_party_provider: ThirdParty;
    vehiclesSet: any;
}