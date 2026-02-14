import {
  DeleteType,
  InsertType,
  InsertTypeMeta,
  MaterialReturn,
  SetMeta,
  UpdateType
} from '@dswda/types';
import { Node, readNodeSource } from './Node';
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
export function add(value: InsertTypeMeta): MaterialReturn {
  return {
    node: ADD,
    independent: false,
    source: value
  };
}

// insert values
export function adds(value: Array<InsertTypeMeta>): MaterialReturn {
  return {
    node: ADDS,
    independent: false,
    source: value
  };
}

// update set
export function set(value: SetMeta): MaterialReturn {
  return {
    node: SET,
    independent: false,
    source: value
  };
}

// update sets
export function sets(value: Array<SetMeta>): MaterialReturn {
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
    options.values.push(readNodeSource<InsertTypeMeta>(node));
  }
  function addValues(node: Node) {
    if (!options.values) {
      options.values = [];
    }
    options.values = options.values.concat(
      readNodeSource<InsertTypeMeta[]>(node)
    );
  }
  function push(this: InsertType, node: Node) {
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

  function push(this: DeleteType, node: Node) {
    if (!this.where) {
      this.where = [];
    }
    this.where.push(
      readNodeSource<NonNullable<DeleteType['where']>[number]>(node)
    );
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
    assign(options.set, readNodeSource<SetMeta>(node));
  }

  function push(this: UpdateType, node: Node) {
    const { name } = node;
    switch (name) {
      case SET:
        addValue(node);
        break;
      case WHERE:
        this.where = [
          readNodeSource<NonNullable<UpdateType['where']>[number]>(node)
        ];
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
