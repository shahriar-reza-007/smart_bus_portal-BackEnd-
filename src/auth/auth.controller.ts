import { Body, Controller, Post, HttpException, HttpStatus, Get, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AdminService } from '../admin/admin.service';

@Controller('auth')
export class AuthController {
  jwtService: any;
  constructor(
    private authService: AuthService,
    private adminService: AdminService,
  ) {}

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    
    const admin = await this.adminService.findByEmail(body.email);
    if (!admin) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }

    const isMatch = await this.adminService.comparePasswords(
      body.password,
      admin.password
    );
    
    if (!isMatch) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }
console.log('Input password:', body.password);
console.log('Stored hash:', admin.password);
console.log('Match result:', isMatch);

    return this.authService.login(admin);
  }

  @Get('verify-token')
verifyToken(@Req() req: Request) {
  const token = this.extractToken(req);
  try {
    const payload = this.jwtService.verify(token);
    return { valid: true, payload };
  } catch (e) {
    return { 
      valid: false, 
      error: e.message,
      secret: this.jwtService['options'].secret,
      token
    };
  }
}

private extractToken(req: Request): string | null {
  const authHeader = req.headers['authorization']; 
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }
  return null;
}
}