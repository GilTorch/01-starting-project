import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { ServerStatusComponent } from './server-status/server-status.component';
import { SupportTicketsComponent } from './support-tickets/support-tickets.component';
import { ServerTrafficComponent } from './server-traffic/server-traffic.component';
import { Traffic } from './server-traffic/traffic.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ServerStatusComponent, SupportTicketsComponent, ServerTrafficComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  dummyTrafficData: Traffic[] = [
    {
      id: 'd1',
      value: 433,
    },
    {
      id: 'd2',
      value: 260,
    },
    {
      id: 'd3',
      value: 290,
    },
    {
      id: 'd4',
      value: 410,
    },
    {
      id: 'd5',
      value: 397,
    },
    {
      id: 'd6',
      value: 488,
    },
    {
      id: 'd47',
      value: 589,
    },
  ];
  maxTraffic = Math.max(...this.dummyTrafficData.map((data) => data.value));
  currentStatus = 'online';
}
