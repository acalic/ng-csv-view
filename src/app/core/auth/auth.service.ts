import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';

interface Credentials {
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(private afAuth: AngularFireAuth) {}

  doGoogleLogin() {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.addScope('profile');
    provider.addScope('email');
    return this.afAuth.signInWithPopup(provider);
  }

  doRegister({ email, password }: Credentials) {
    return this.afAuth.createUserWithEmailAndPassword(email, password);
  }

  doLogin({ email, password }: Credentials) {
    return this.afAuth.signInWithEmailAndPassword(email, password);
  }

  doLogout() {
    return this.afAuth.signOut();
  }
}
