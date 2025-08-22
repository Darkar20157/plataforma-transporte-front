import { ThirdParty } from "../../third-party/interfaces/third-party.interfaces";
import { Role } from "./enums/Role";

export interface User {
    id: number | null,
    state: boolean,
    username: string | '';
    password_hash: string | '';
    role: Role | null;
    third_party_user: ThirdParty | null;
}