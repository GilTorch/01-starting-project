import { Component, Input } from '@angular/core';
import { Traffic } from './traffic.model';

@Component({
  selector: 'app-server-traffic',
  standalone: true,
  imports: [],
  templateUrl: './server-traffic.component.html',
  styleUrl: './server-traffic.component.css'
})
export class ServerTrafficComponent {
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
}
