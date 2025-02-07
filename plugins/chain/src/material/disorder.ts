import { MaterialReturn } from '@dswda/types';

export function min(field: string, as?: string): MaterialReturn {
  return {
    node: 'min',
    independent: true,
    source: {
      as,
      value: field
    }
  };
}

export function max(field: string, as?: string): MaterialReturn {
  return {
    node: 'max',
    independent: true,
    source: {
      as,
      value: field
    }
  };
}

export function count(field: string, as?: string): MaterialReturn {
  return {
    node: 'count',
    independent: true,
    source: {
      as,
      value: field
    }
  };
}

export function sum(field: string, as?: string): MaterialReturn {
  return {
    node: 'sum',
    independent: true,
    source: {
      as,
      value: field
    }
  };
}

export function avg(field: string, as?: string): MaterialReturn {
  return {
    node: 'avg',
    independent: true,
    source: {
      as,
      value: field
    }
  };
}
