import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../model/appointment';
import { DatePipe, NgFor } from '@angular/common';

@Component({
  selector: 'app-appoinment-list',
  standalone: true,
  imports: [FormsModule,NgFor,DatePipe],
  templateUrl: './appoinment-list.component.html',
  styleUrl: './appoinment-list.component.css'
})
export class AppoinmentListComponent implements OnInit {

newAppointmentTitle: string = ""

newAppointmentDate: Date = new Date

appointments:Appointment[]=[]

ngOnInit(): void {
  let saveAppointments=localStorage.getItem('appointments')
  this.appointments=saveAppointments ? JSON.parse(saveAppointments) : []
}

addAppointment(){
  // alert(this.newAppointmentTitle +" " + this.newAppointmentDate )
  if(this.newAppointmentTitle.trim().length && this.newAppointmentDate){
    let newAppointment:Appointment={
      id:Date.now(),
      title:this.newAppointmentTitle,
      date:this.newAppointmentDate
    }
    this.appointments.push(newAppointment)
    this.newAppointmentTitle=""
    this.newAppointmentDate=new Date()

    // alert(this.appointments.length)
    localStorage.setItem('appointments',JSON.stringify(this.appointments))
  }
}
deleteAppointment(index:number){
  this.appointments.splice(index,1)
  localStorage.setItem('appointments',JSON.stringify(this.appointments))
}
}
