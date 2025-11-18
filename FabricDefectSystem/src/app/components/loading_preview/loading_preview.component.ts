import { Component } from '@angular/core';

@Component({
  selector: 'image-loading-spinner',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center p-8">
      <div class="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
      <p class="mt-4 text-gray-600">Loading image</p>
    </div>
  `
})
export class LoadingImageComponent {}
