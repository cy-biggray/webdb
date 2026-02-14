type SortableRecord = Record<string, number>;

export const sortBy = <T extends SortableRecord>(
  array: Array<T>,
  key: keyof T & string,
  order: 'asc' | 'desc' = 'asc'
): Array<T> => {
  return array.sort((a, b) => {
    if (order === 'asc') {
      return a[key] - b[key];
    }
    return b[key] - a[key];
  });
};
