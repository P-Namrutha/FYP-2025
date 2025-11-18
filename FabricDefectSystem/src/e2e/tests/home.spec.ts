import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { HomePageComponent } from '../../app/pages/home/home.component';
import { HomePageObject } from '../page_objects/home.po';
import { By } from '@angular/platform-browser';

describe('Home Page', () => {
  let fixture: ComponentFixture<HomePageComponent>;
  let component: HomePageComponent;
  let router: Router;
  let homePO: HomePageObject;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes([
          { path: 'analyze', redirectTo: '' } // mock route
        ])
      ],
      declarations: [HomePageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePageComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    homePO = new HomePageObject(router);

    // Spy on router.navigate
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));

    fixture.detectChanges(); // render
  });

  it('should navigate to /analyze when Start Analysis button is clicked', () => {
    // Use Page Object to navigate (optional)
    homePO.navigateTo();

    // Click the button via Page Object
    homePO.clickStartAnalysisButton();

    // Assert: router.navigate was called with '/analyze'
    expect(router.navigate).toHaveBeenCalledWith(['/analyze']);
  });

  // Alternative: Direct DOM test (more common)
  it('should navigate to /analyze on button click (DOM)', () => {
    const button = fixture.debugElement.query(By.css('button'));
    expect(button).toBeTruthy();
    expect(button.nativeElement.textContent).toContain('Start Analysis');

    button.triggerEventHandler('click', null);

    expect(router.navigate).toHaveBeenCalledWith(['/analyze']);
  });
});
