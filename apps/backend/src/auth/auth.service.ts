import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { Role } from '../../generated/prisma/client';
import * as bcrypt from 'bcryptjs';
import { SignUpDto, SignInDto } from './dto';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { winstonLogger } from './../logger/winston.logger';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  async signup(dto: SignUpDto) {
    try {
      const existingUser = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });

      if (existingUser) {
        winstonLogger.warn(
          `Signup failed: Email already registered (${dto.email})`,
        );
        throw new BadRequestException('Email already registered');
      }

      const hashedPassword = await bcrypt.hash(dto.password, 10);

      const user = await this.prisma.user.create({
        data: {
          name: dto.name,
          email: dto.email,
          password: hashedPassword,
          role: dto.role || Role.OFFICER,
        },
      });

      winstonLogger.info(
        `New user signed up: ${user.email} (Role: ${user.role})`,
      );

      const { password, ...result } = user;
      return result;
    } catch (error) {
      winstonLogger.error(
        `Signup error for email ${dto.email}: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  async signin(dto: SignInDto) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });

      if (!user) {
        winstonLogger.warn(`Signin failed: Invalid credentials (${dto.email})`);
        throw new UnauthorizedException('Invalid credentials');
      }

      const passwordMatch = await bcrypt.compare(dto.password, user.password);
      if (!passwordMatch) {
        winstonLogger.warn(`Signin failed: Invalid credentials (${dto.email})`);
        throw new UnauthorizedException('Invalid credentials');
      }

      const payload = { sub: user.id, role: user.role };
      const token = await this.signToken(user.id, user.email, user.role);

      winstonLogger.info(
        `User signed in successfully: ${user.email} (Role: ${user.role})`,
      );

      return { access_token: token };
    } catch (error) {
      winstonLogger.error(
        `Signin error for email ${dto.email}: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  private async signToken(
    userId: number,
    email: string,
    role: Role,
  ): Promise<string> {
    try {
      const payload = {
        sub: userId,
        email,
        role,
      };

      const secret = this.config.get<string>('JWT_SECRET');

      const token = await this.jwtService.signAsync(payload, {
        expiresIn: '45m',
        secret: secret,
      });

      winstonLogger.info(`JWT token generated for ${email}`);
      return token;
    } catch (error) {
      winstonLogger.error(
        `Token generation failed for ${email}: ${error.message}`,
        error,
      );
      throw error;
    }
  }
}
