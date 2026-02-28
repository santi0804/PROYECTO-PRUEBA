import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { AppointmentsComponent } from './appointments.component';

describe('AppointmentsComponent', () => {
  let component: AppointmentsComponent;
  let fixture: ComponentFixture<AppointmentsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [AppointmentsComponent],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add a new appointment', () => {
    const initialLength = component.appointments.length;
    component.addAppointment('Nueva cita');
    expect(component.appointments.length).toBe(initialLength + 1);
    expect(component.appointments[initialLength].title).toBe('Nueva cita');
  });

  it('should toggle appointment completion', () => {
    const appt = component.appointments[0];
    const initialStatus = appt.completed;
    component.toggleCompleted(appt);
    expect(appt.completed).toBe(!initialStatus);
  });

  it('should delete an appointment', () => {
    const appt = component.appointments[0];
    component.deleteAppointment(appt);
    expect(component.appointments.find(a => a.id === appt.id)).toBeUndefined();
  });
});
