import { ConflictException, Injectable } from '@nestjs/common';
import argon from 'argon2';
import { PrismaService } from '../prisma/prisma.service';
import { SignupDto } from './dto/signup.dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  private async hashPassword(password: string): Promise<string> {
    return await argon.hash(password);
  }

  async signup(signupData: SignupDto): Promise<void> {
    console.log('Users: ', await this.prisma.user.findMany());
    const hashedPassword = await this.hashPassword(signupData.password);
    try {
      const user = await this.prisma.user.create({
        data: {
          email: signupData.email,
          passwordHash: hashedPassword,
        },
      });
      await this.prisma.userProfile.create({
        data: {
          userId: user.id,
          name: signupData.name,
        },
      });
    } catch (error: unknown) {
      const CONFLICT_ERROR_CODE = 'P2002';
      const err = error as {
        code: string;
      };
      if (err?.code === CONFLICT_ERROR_CODE) {
        throw new ConflictException(
          `User with email ${signupData.email} already exists`,
        );
      }
      throw error;
    }
  }
}
