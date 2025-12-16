
import { Component, OnInit } from '@angular/core';
import { GlobalMessageService, GlobalMessage } from '../global-message.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  messages: GlobalMessage[] = [];
  constructor(private service: GlobalMessageService) {}
  ngOnInit() {
    this.service.getActiveMessages().subscribe(m => this.messages = m);
  }
}
