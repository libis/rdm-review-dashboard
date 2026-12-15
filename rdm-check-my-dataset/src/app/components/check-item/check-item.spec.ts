import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckItem } from './check-item';
import { Config } from '../../services/config';

describe('CheckItem', () => {
  let component: CheckItem;
  let fixture: ComponentFixture<CheckItem>;

  async function render(definition: object, result: object) {
    fixture.componentRef.setInput('issue', { definition, result });
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).textContent;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckItem],
      providers: [{ provide: Config, useValue: { noResultWarning: 'Please check this by hand.' } }],
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckItem);
    component = fixture.componentInstance;
  });

  it('should create', async () => {
    await render({ all_results_header: 'A README is present' }, { result: true, warning: null });
    expect(component).toBeTruthy();
  });

  it('shows the general text for a check without a result', async () => {
    const text = await render({ all_results_header: 'An ORCID is present' }, { result: null, warning: null });
    expect(text).toContain('Please check this by hand.');
  });

  it('prefers the check\'s own no-result text', async () => {
    const text = await render({ all_results_header: 'An ORCID is present', no_result_warning: 'No ORCID found.' },
      { result: null, warning: null });
    expect(text).toContain('No ORCID found.');
    expect(text).not.toContain('Please check this by hand.');
  });

  it('shows no no-result text for a passed check', async () => {
    const text = await render({ all_results_header: 'An ORCID is present' }, { result: true, warning: null });
    expect(text).not.toContain('Please check this by hand.');
  });
});
