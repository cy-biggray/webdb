export function errHandle(info: any, active?: undefined, type?: string): void {
  // eslint-disable-next-line no-unreachable
  // console[type!](info);
}
export function warnHandle(info: any, active: undefined, type?: string): void {
  // eslint-disable-next-line no-unreachable
  console[type!](info);
}
