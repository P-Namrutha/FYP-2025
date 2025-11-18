import { Injectable } from '@angular/core';
import { Result_Analysis, Defect } from '../models/defect.model';
import { delay, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Analysis_defectService {
  analyze(imageBase64: string) {
    return of(this.mock_Analysis()).pipe(delay(3000));
  }

  private mock_Analysis(): Result_Analysis {
    const defects: Defect[] = [];
    const rand_number = Math.random();

    if (rand_number > 0.7) {
      defects.push({
        type: 'tear',
        severity: 'moderate',
        confidence: 0.92,
        boundingBox: { x: 120, y: 80, width: 60, height: 100 }
      });
    }
    if (rand_number > 0.8) {
      defects.push({
        type: 'stain',
        severity: 'minor',
        confidence: 0.87,
        boundingBox: { x: 200, y: 150, width: 40, height: 40 }
      });
    }

    const overall = defects.length === 0 ? 'clean' :
      defects.some(d => d.severity === 'severe') ? 'severe' :
        defects.some(d => d.severity === 'moderate') ? 'moderate' : 'minor';

    return {
      imageUrl: 'data:image/jpeg;base64,...',
      defects,
      overallSeverity: overall
    };
  }
}
