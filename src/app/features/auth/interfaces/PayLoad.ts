import { Role } from "./enums/Role";

export interface Payload {
    username: string | '',
    role: Role | null
}