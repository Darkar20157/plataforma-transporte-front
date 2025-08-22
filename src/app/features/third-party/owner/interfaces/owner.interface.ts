import { ThirdParty } from "../../interfaces/third-party.interfaces";

export interface Owner {
    id: number | null;
    state: boolean;
    third_party_owner: ThirdParty
}