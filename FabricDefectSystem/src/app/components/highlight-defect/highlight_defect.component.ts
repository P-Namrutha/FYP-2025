import { Component, Input } from '@angular/core';
import { Defect } from '../../models/defect.model';
import {NgClass, PercentPipe} from '@angular/common';

@Component({
  selector: 'image-defect-highlight',
  standalone: true,
  imports: [
    NgClass,
    PercentPipe
  ],
  template: `
    <div class="relative inline-block">
      <img [src]="imageUrl" class="max-w-full"/>
      <div
        *ngFor="let defect of defects"
        class="absolute border-4"
        [ngClass]="{
          'border-red-500': defect.severity === 'severe',
          'border-yellow-500': defect.severity === 'moderate',
          'border-green-500': defect.severity === 'minor'
        }"
        [style.left.px]="defect.boundingBox?.x"
        [style.top.px]="defect.boundingBox?.y"
        [style.width.px]="defect.boundingBox?.width"
        [style.height.px]="defect.boundingBox?.height"
      >
        <span class="absolute -top-8 left-0 bg-black text-white text-xs px-2 py-1 rounded">
          {{ defect.type }} ({{ defect.confidence | percent }})
        </span>
      </div>
    </div>
  `
})
export class HighlightDefectComponent {
  @Input() imageUrl!: string;
  @Input() defects: Defect[] = [];
}
