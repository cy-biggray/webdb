function base64ToArrayBuffer(base64: string) {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let index = 0; index < len; index++) {
    bytes[index] = binaryString.charCodeAt(index);
  }
  return bytes.buffer;
}
export { base64ToArrayBuffer };
