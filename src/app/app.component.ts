import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppoinmentListComponent } from './appoinment-list/appoinment-list.component';
import { AppointmentsListComponent } from './appointments-list/appointments-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,AppoinmentListComponent,AppointmentsListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AppointmentApp';
}
