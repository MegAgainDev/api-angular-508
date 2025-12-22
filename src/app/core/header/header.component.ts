
import { Component, OnInit } from '@angular/core';
import { GlobalMessageService } from '../global-message.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  messages: any[] = [];
  constructor(private svc: GlobalMessageService) {}
  ngOnInit() {
    this.svc.getActiveMessages().subscribe(m => this.messages = m);
  }
}
