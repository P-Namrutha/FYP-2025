import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class HomePageObject {
  constructor(private router: Router) {}

  navigateTo(): Promise<boolean> {
    return this.router.navigate(['/']);
  }

  clickStartAnalysisButton(): void {
    const btn = this.getStartButton();
    if (!btn) throw new Error('Start Analysis button not found');
    btn.click();
  }

  isStartAnalysisButtonVisible(): boolean {
    const btn = this.getStartButton();
    return !!btn && btn.offsetParent !== null;
  }

  private getStartButton(): HTMLElement | null {
    const buttons = document.querySelectorAll('button');
    for (const btn of Array.from(buttons)) {
      if (btn.textContent?.trim() === 'Start Analysis') {
        return btn as HTMLElement;
      }
    }
    return null;
  }
}
