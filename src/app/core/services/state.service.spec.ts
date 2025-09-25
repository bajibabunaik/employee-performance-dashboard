import { TestBed } from '@angular/core/testing';
import { StateService } from './state.service';
import { Employee } from '../models/employee.models';

describe('StateService', () => {
  let svc: StateService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [StateService] });
    svc = TestBed.inject(StateService);
  });

  it('updates BehaviorSubject and Signal together', (done) => {
    const item: Employee = { id:'1', name:'A', role:'X', department:'D', performance:[] };
    svc.setEmployees([item]);
    svc.employees$.subscribe(list => {
      expect(list.length).toBe(1);
      expect(svc.employeesSignal()).toEqual(list);
      done();
    });
  });
});
