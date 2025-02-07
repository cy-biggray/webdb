import {
  DeleteType,
  InsertType,
  MaterialReturn,
  RSA,
  UpdateType
} from '@dswda/types';
import { Node } from './Node';
import { assign } from '@dswda/shared';

// insert values
export function add(value: RSA): MaterialReturn {
  return {
    node: 'add',
    independent: false,
    source: value
  };
}

// insert values
export function adds(value: Array<RSA>): MaterialReturn {
  return {
    node: 'adds',
    independent: false,
    source: value
  };
}

// update set
export function set(value: RSA): MaterialReturn {
  return {
    node: 'set',
    independent: false,
    source: value
  };
}

// update sets
export function sets(value: Array<RSA>): MaterialReturn {
  return {
    node: 'sets',
    independent: false,
    source: value
  };
}

export function insertRoot(table: string): MaterialReturn {
  const options: InsertType = {
    into: table,
    values: []
  };
  function addValue(node: Node) {
    if (!options.values) {
      options.values = [];
    }
    options.values.push(node.source);
  }
  function addValues(node: Node) {
    if (!options.values) {
      options.values = [];
    }
    options.values = options.values.concat(node.source);
  }
  function push(this: RSA, node: Node) {
    const { name } = node;
    switch (name) {
      case 'add':
        addValue(node);
        break;
      case 'adds':
        addValues(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: ['add', 'adds'],
    node: 'insertRoot',
    source: options
  };
}

export function deleteRoot(table: string): MaterialReturn {
  const options: DeleteType = {
    from: table
  };

  function push(this: RSA, node: Node) {
    if (!options.where) {
      options.where = [];
    }
    options.where = node.source;
  }
  return {
    push,
    independent: true,
    child: ['where'],
    node: 'insertRoot',
    source: options
  };
}

export function updateRoot(table: string): MaterialReturn {
  const options: UpdateType = {
    from: table,
    set: {}
  };
  function addValue(node: Node) {
    if (!options.set) {
      options.set = {};
    }
    assign(options.set, node.source);
  }

  function push(this: RSA, node: Node) {
    const { name } = node;
    switch (name) {
      case 'set':
        addValue(node);
        break;
      case 'where':
        options.where = node.source;
        break;
    }
  }
  return {
    push,
    independent: true,
    child: ['where', 'set'],
    node: 'updateRoot',
    source: options
  };
}
