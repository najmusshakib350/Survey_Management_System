"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../generated/prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const jwt_1 = require("@nestjs/jwt");
const prisma_service_1 = require("../prisma/prisma.service");
const config_1 = require("@nestjs/config");
const winston_logger_1 = require("./../logger/winston.logger");
let AuthService = class AuthService {
    jwtService;
    prisma;
    config;
    constructor(jwtService, prisma, config) {
        this.jwtService = jwtService;
        this.prisma = prisma;
        this.config = config;
    }
    async signup(dto) {
        try {
            const existingUser = await this.prisma.user.findUnique({
                where: { email: dto.email },
            });
            if (existingUser) {
                winston_logger_1.winstonLogger.warn(`Signup failed: Email already registered (${dto.email})`);
                throw new common_1.BadRequestException('Email already registered');
            }
            const hashedPassword = await bcrypt.hash(dto.password, 10);
            const user = await this.prisma.user.create({
                data: {
                    name: dto.name,
                    email: dto.email,
                    password: hashedPassword,
                    role: dto.role || client_1.Role.OFFICER,
                },
            });
            winston_logger_1.winstonLogger.info(`New user signed up: ${user.email} (Role: ${user.role})`);
            const { password, ...result } = user;
            return result;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Signup error for email ${dto.email}: ${error.message}`, error);
            throw error;
        }
    }
    async signin(dto) {
        try {
            const user = await this.prisma.user.findUnique({
                where: { email: dto.email },
            });
            if (!user) {
                winston_logger_1.winstonLogger.warn(`Signin failed: Invalid credentials (${dto.email})`);
                throw new common_1.UnauthorizedException('Invalid credentials');
            }
            const passwordMatch = await bcrypt.compare(dto.password, user.password);
            if (!passwordMatch) {
                winston_logger_1.winstonLogger.warn(`Signin failed: Invalid credentials (${dto.email})`);
                throw new common_1.UnauthorizedException('Invalid credentials');
            }
            const payload = { sub: user.id, role: user.role };
            const token = await this.signToken(user.id, user.email, user.role);
            winston_logger_1.winstonLogger.info(`User signed in successfully: ${user.email} (Role: ${user.role})`);
            return { access_token: token };
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Signin error for email ${dto.email}: ${error.message}`, error);
            throw error;
        }
    }
    async signToken(userId, email, role) {
        try {
            const payload = {
                sub: userId,
                email,
                role,
            };
            const secret = this.config.get('JWT_SECRET');
            const token = await this.jwtService.signAsync(payload, {
                expiresIn: '45m',
                secret: secret,
            });
            winston_logger_1.winstonLogger.info(`JWT token generated for ${email}`);
            return token;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Token generation failed for ${email}: ${error.message}`, error);
            throw error;
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        prisma_service_1.PrismaService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map