import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class UserService {
  constructor(private afAuth: AngularFireAuth) {}

  async getCurrentUser() {
    const user = await firstValueFrom(this.afAuth.authState);
    if (!user) throw new Error('No user logged in');
    return user;
  }

  async updateCurrentUser(value: { name: string }) {
    const user = await this.getCurrentUser();
    return user.updateProfile({ displayName: value.name, photoURL: user.photoURL });
  }
}
