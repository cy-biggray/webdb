class Mapper {
  keys = {
    1: { a: 1 },
    2: 2,
    3: '3'
  };

  constructor() {
    // eslint-disable-next-line prefer-rest-params
    console.log('lxh---map', arguments);
  }

  set() {}

  get() {}
  clear() {}
  has() {}
  delete() {}
  size() {}
}

export default Mapper;
