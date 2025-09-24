import { Component, OnInit } from '@angular/core';
import { Appointment } from '../model/appointment';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-appointments-list',
  standalone: true,
  imports: [FormsModule,NgFor],
  templateUrl: './appointments-list.component.html',
  styleUrl: './appointments-list.component.css'
})
export class AppointmentsListComponent implements OnInit {

newAppointmentTitle:string=""

newAppointmentDate:Date=new Date

appointments:Appointment[]=[]

ngOnInit(): void {
let saveAppointments= localStorage.getItem('appointments')
this.appointments=saveAppointments ? JSON.parse(saveAppointments):[]
}

addAppointment(){
  if(this.newAppointmentTitle.trim().length && this.newAppointmentDate){
    let newAppointment:Appointment={
     id:Date.now(),
     title:this.newAppointmentTitle,
     date:this.newAppointmentDate
    }
     console.log(newAppointment)
    this.newAppointmentTitle=''
    this.newAppointmentDate=new Date
   this.appointments.push(newAppointment)
  } 
  localStorage.setItem('appointments',JSON.stringify(this.appointments)) 
}

deleteAppointment(index:number){
  this.appointments.splice(index,1)
  localStorage.setItem('appointments',JSON.stringify(this.appointments))
}

}
