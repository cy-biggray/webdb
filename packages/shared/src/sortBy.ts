export const sortBy = (
  array: Array<any>,
  key: string,
  order = 'asc'
): Array<any> => {
  return array.sort(function (a, b) {
    if (order === 'asc') {
      return a[key] - b[key];
    } else {
      return b[key] - a[key];
    }
  });
};
