import {
  DeleteType,
  InsertType,
  MaterialReturn,
  RSA,
  UpdateType
} from '@dswda/types';
import { Node } from './Node';
import { assign } from '@dswda/shared';
import {
  ADD,
  ADDS,
  DELETE_ROOT,
  INSERT_ROOT,
  SET,
  SETS,
  UPDATE_ROOT,
  WHERE
} from './constants';

// insert values
export function add(value: RSA): MaterialReturn {
  return {
    node: ADD,
    independent: false,
    source: value
  };
}

// insert values
export function adds(value: Array<RSA>): MaterialReturn {
  return {
    node: ADDS,
    independent: false,
    source: value
  };
}

// update set
export function set(value: RSA): MaterialReturn {
  return {
    node: SET,
    independent: false,
    source: value
  };
}

// update sets
export function sets(value: Array<RSA>): MaterialReturn {
  return {
    node: SETS,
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
      case ADD:
        addValue(node);
        break;
      case ADDS:
        addValues(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: [ADD, ADDS],
    node: INSERT_ROOT,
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
    // 修复：将 where 条件添加到数组，而不是覆盖
    options.where.push(node.source);
  }
  return {
    push,
    independent: true,
    child: [WHERE],
    node: DELETE_ROOT,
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
      case SET:
        addValue(node);
        break;
      case WHERE:
        options.where = node.source;
        break;
    }
  }
  return {
    push,
    independent: true,
    child: [WHERE, SET],
    node: UPDATE_ROOT,
    source: options
  };
}
