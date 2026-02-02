import { Role } from './../../../generated/prisma/client';
export declare class SignUpDto {
    name: string;
    email: string;
    password: string;
    role?: Role;
}
