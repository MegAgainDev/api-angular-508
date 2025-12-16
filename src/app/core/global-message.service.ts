
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

export interface GlobalMessage {
  type: 'maintenance' | 'alert' | 'notice';
  message: string;
  startDate: string;
  endDate: string;
}

@Injectable({ providedIn: 'root' })
export class GlobalMessageService {
  private url = 'assets/global-messages.json';
  constructor(private http: HttpClient) {}
  getActiveMessages() {
    const today = new Date();
    return this.http.get<GlobalMessage[]>(this.url).pipe(
      map(messages =>
        messages.filter(m => {
          const start = new Date(m.startDate);
          const end = new Date(m.endDate);
          return today >= start && today <= end;
        })
      )
    );
  }
}
