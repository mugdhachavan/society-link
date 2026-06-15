import { Injectable, signal } from '@angular/core';
import { AppRole } from '../../layout/constants/navigation.constants';

type SeedUser = {
  email: string;
  password: string;
  role: AppRole;
  displayName: string;
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly seedUsers: SeedUser[] = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'admin',
      displayName: 'Admin'
    }
  ];

  readonly currentRole = signal<AppRole>(this.readRole());
  readonly currentUserEmail = signal<string | null>(this.readEmail());

  login(identity: string, password: string): { ok: true; role: AppRole } | { ok: false } {
    const normalized = identity.trim().toLowerCase();
    const found = this.seedUsers.find((u) => u.email.toLowerCase() === normalized);
    if (found) {
      if (password !== found.password) return { ok: false };
      this.setSession(found.email, found.role);
      return { ok: true, role: found.role };
    }

    // Dummy default: any non-seeded login becomes resident.
    this.setSession(identity.trim(), 'resident');
    return { ok: true, role: 'resident' };
  }

  logout(): void {
    this.currentUserEmail.set(null);
    this.currentRole.set('resident');
    localStorage.removeItem('sl_user_email');
    localStorage.removeItem('sl_role');
  }

  setRole(role: AppRole): void {
    this.currentRole.set(role);
    localStorage.setItem('sl_role', role);
  }

  private setSession(email: string, role: AppRole): void {
    this.currentUserEmail.set(email);
    this.currentRole.set(role);
    localStorage.setItem('sl_user_email', email);
    localStorage.setItem('sl_role', role);
  }

  private readRole(): AppRole {
    const stored = localStorage.getItem('sl_role') as AppRole | null;
    return stored ?? 'resident';
  }

  private readEmail(): string | null {
    return localStorage.getItem('sl_user_email');
  }
}

