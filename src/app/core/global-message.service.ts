
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class GlobalMessageService {
  private url = 'assets/global-messages.json';
  constructor(private http: HttpClient) {}
  getActiveMessages() {
    const today = new Date();
    return this.http.get<any[]>(this.url).pipe(
      map(m => m.filter(x => new Date(x.startDate) <= today && today <= new Date(x.endDate)))
    );
  }
}
