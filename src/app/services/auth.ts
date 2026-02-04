import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private baseUrl = 'https://localhost:44342/api/User';

  constructor(private http: HttpClient) {}

  register(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, user, {
      responseType: 'text'
    });
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/login?email=${email}&password=${password}`,
      {},
      { responseType: 'text' }
    );
  }
}
