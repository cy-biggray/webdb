import { MaterialReturn } from '@dswda/types';
import { AVG, COUNT, MAX, MIN, SUM, SVG } from './constants';

export function min(field: string, as?: string): MaterialReturn {
  return {
    node: MIN,
    independent: true,
    source: {
      as,
      value: field
    }
  };
}

export function max(field: string, as?: string): MaterialReturn {
  return {
    node: MAX,
    independent: true,
    source: {
      as,
      value: field
    }
  };
}

export function count(field: string, as?: string): MaterialReturn {
  return {
    node: COUNT,
    independent: true,
    source: {
      as,
      value: field
    }
  };
}

export function sum(field: string, as?: string): MaterialReturn {
  return {
    node: SUM,
    independent: true,
    source: {
      as,
      value: field
    }
  };
}

export function avg(field: string, as?: string): MaterialReturn {
  return {
    node: AVG,
    independent: true,
    source: {
      as,
      value: field
    }
  };
}
