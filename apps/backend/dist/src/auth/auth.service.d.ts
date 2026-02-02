import { Role } from '../../generated/prisma/client';
import { SignUpDto, SignInDto } from './dto';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
export declare class AuthService {
    private jwtService;
    private prisma;
    private config;
    constructor(jwtService: JwtService, prisma: PrismaService, config: ConfigService);
    signup(dto: SignUpDto): Promise<{
        id: number;
        name: string;
        email: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
    signin(dto: SignInDto): Promise<{
        access_token: string;
    }>;
    private signToken;
}
