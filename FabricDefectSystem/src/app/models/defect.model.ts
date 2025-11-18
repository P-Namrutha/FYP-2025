export interface Defect {
  type: 'tear' | 'hole' | 'stain' | 'scratch' | 'none';
  severity: 'minor' | 'moderate' | 'severe';
  confidence: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface Result_Analysis {
  imageUrl: string;
  defects: Defect[];
  overallSeverity: 'minor' | 'moderate' | 'severe' | 'clean';
}
