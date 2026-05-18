import { Injectable } from '@nestjs/common';

@Injectable()
export class OtpService {
  private otpStore = new Map<string, { code: string; expiresAt: Date }>();

  generate(email: string): string {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    this.otpStore.set(email, { code, expiresAt });
    return code;
  }

  verify(email: string, code: string): boolean {
    const entry = this.otpStore.get(email);
    if (!entry) return false;
    if (new Date() > entry.expiresAt) {
      this.otpStore.delete(email);
      return false;
    }
    if (entry.code !== code) return false;
    this.otpStore.delete(email);
    return true;
  }
}
