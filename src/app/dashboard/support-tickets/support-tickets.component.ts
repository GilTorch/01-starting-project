import { Component } from '@angular/core';
import { TicketComponent } from '../tickets/ticket/ticket.component';

@Component({
  selector: 'app-support-tickets',
  standalone: true,
  imports: [TicketComponent],
  templateUrl: './support-tickets.component.html',
  styleUrl: './support-tickets.component.css'
})
export class SupportTicketsComponent {

}
