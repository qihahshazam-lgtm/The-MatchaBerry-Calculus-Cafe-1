
export interface DerivativeResult {
  expression: string;
  derivativeX: string;
  derivativeY: string;
  valueX?: number;
  valueY?: number;
  atPoint?: { x: number; y: number };
}

export interface DirectionalResult extends DerivativeResult {
  directionX: number;
  directionY: number;
  directionalDerivative: number;
  unitVector: { u: number; v: number };
}

export enum Page {
  Welcome = 'WELCOME',
  Partial = 'PARTIAL',
  Directional = 'DIRECTIONAL'
}
