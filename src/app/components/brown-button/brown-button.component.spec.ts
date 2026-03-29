import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrownButtonComponent } from './brown-button.component';

describe('BrownButtonComponent', () => {
  let component: BrownButtonComponent;
  let fixture: ComponentFixture<BrownButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BrownButtonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrownButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have button text "Button"', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('button')?.textContent?.trim()).toBe('Button');
  });

  it('should call onClick when button is clicked', () => {
    spyOn(component, 'onClick');
    const button = fixture.nativeElement.querySelector('button');
    button.click();
    expect(component.onClick).toHaveBeenCalled();
  });

  it('should have correct styling classes', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    expect(button?.classList.contains('brown-button')).toBeTruthy();
  });
})