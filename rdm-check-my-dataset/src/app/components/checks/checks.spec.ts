import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

import { Checks } from './checks';
import { Config } from '../../services/config';

const config = {
  issues: signal([]),
  loadIssues: async () => {},
  helpDeskEmail: 'helpdesk@example.org',
  supportLink: '',
  dataverseName: 'RDR',
  allChecksSucceededHTML: '',
  noResultWarning: '',
};

describe('Checks', () => {
  let component: Checks;
  let fixture: ComponentFixture<Checks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Checks],
      providers: [provideHttpClient(), { provide: Config, useValue: config }],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Checks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
