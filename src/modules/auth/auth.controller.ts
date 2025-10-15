import { Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('v1/auth')
export class AuthController {
  constructor(private readonly AuthService: AuthService) {}

  @Get('test')
  test(): string {
    return this.AuthService.attempt();
  }
}
