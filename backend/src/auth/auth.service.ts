import {
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { UsersService } from '../users/users.service';
import { SignupDTO } from './dto/signup.dto';
import { LoginDTO } from './dto/login.dto';
import { User } from '../users/entities/user.entity';
import { TokenService } from '../token/token.service';
import { PasswordService } from '../password/password.service';
import { EmailVerificationService } from '../email-verification/email-verification.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly tokenService: TokenService,
    private readonly passwordService: PasswordService,
    private readonly emailVerificationService: EmailVerificationService,
  ) {}

  async signup(signupDto: SignupDTO): Promise<User> {
    const existingUser = await this.usersService.findByEmail(signupDto.email);
    if (existingUser) {
      throw new ConflictException('User already exists');
    }
    const hashedPassword = await this.passwordService.hash(signupDto.password);
    const user = await this.usersService.create({
      ...signupDto,
      password: hashedPassword,
    });
    await this.emailVerificationService.sendVerificationOtp({
      email: user.email,
    });

    return user;
  }

  async login(loginDto: LoginDTO) {
    const user = await this.usersService.findByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    if (!user.isVerified) {
      throw new ForbiddenException('Email not verified');
    }
    console.log(loginDto.password, user);
    const isPasswordValid = await this.passwordService.compare(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const tokens = await this.tokenService.generateTokenPair({
      sub: String(user.id),
      email: user.email,
    });
    return {
      user,
      tokens,
    };
  }

  async refreshAccessToken(refreshToken: string) {
    const payload = await this.tokenService.verifyRefreshToken(refreshToken);
    const user = await this.usersService.findById(payload.sub);
    if (!user) {
      throw new UnauthorizedException('User no longer exists');
    }
    return this.tokenService.generateAccessToken({
      sub: String(user.id),
      email: user.email,
    });
  }
  async getMe(userId: string): Promise<User> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }

  async verifyOtp(verifyOtpDto: { email: string; otp: string }): Promise<void> {
    await this.emailVerificationService.verifyOtp(verifyOtpDto);
  }

  async resendOtp(email: string): Promise<void> {
    await this.emailVerificationService.resendOtp(email);
  }
}
