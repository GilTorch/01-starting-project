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
  @Input({ required: true }) trafficData!: Traffic[];
  @Input({ required: true }) maxTraffic!: number;
}
