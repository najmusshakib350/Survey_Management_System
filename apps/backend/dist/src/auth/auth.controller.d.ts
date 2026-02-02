import { AuthService } from './auth.service';
import { SignUpDto, SignInDto } from './dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    signup(dto: SignUpDto): Promise<{
        id: number;
        name: string;
        email: string;
        role: import("../../generated/prisma/enums").Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
    signin(dto: SignInDto): Promise<{
        access_token: string;
    }>;
}
