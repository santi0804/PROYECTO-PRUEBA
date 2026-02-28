import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-appointments',
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.scss']
})
export class AppointmentsComponent implements OnInit {
  appointments = [
    { id: 1, title: 'Cita médica', comment: '', completed: false }
  ];

  constructor() {}

  ngOnInit() {}

  addAppointment(title: string) {
    if (!title) return;
    const newId = this.appointments.length + 1;
    this.appointments.push({ id: newId, title, comment: '', completed: false });
  }

  toggleCompleted(appt: any) {
    appt.completed = !appt.completed;
  }

  deleteAppointment(appt: any) {
    this.appointments = this.appointments.filter(a => a.id !== appt.id);
  }
}
