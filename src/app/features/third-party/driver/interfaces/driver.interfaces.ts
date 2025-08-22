import { ThirdParty } from "../../interfaces/third-party.interfaces";

export interface Driver {
    id: number | null;
    state: boolean;
    third_party_driver: ThirdParty
}