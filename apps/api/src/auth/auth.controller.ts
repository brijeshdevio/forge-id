import { Body, Controller, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { apiResponse } from '../utils';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async handleSignup(
    @Body() body: SignupDto,
    @Res() res: Response,
  ): Promise<Response> {
    await this.authService.signup(body);
    return apiResponse(201, { message: 'User created successfully' })(res);
  }
}
