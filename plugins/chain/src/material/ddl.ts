import {
  AlterTable,
  AlterTableField,
  AlterTableType,
  DataBase,
  MaterialReturn,
  RSA,
  Table
} from '@dswda/types';
import { Node } from './Node';
import { normalizeStoreOptions, normalizeTableOptions } from '@dswda/shared';
import {
  ACTION,
  ACTIONS,
  ALTER,
  AUTO,
  CREATE_ROOT,
  PRIMARY,
  STORE,
  TABLE,
  TABLE_FIELD,
  VERSION
} from './constants';

// 版本号
export function version(v: number): MaterialReturn {
  return {
    node: VERSION,
    independent: true,
    source: v
  };
}

// 创建table的  TableFieldMeta
export function tableField(
  fieldName: string,
  unique?: boolean
): MaterialReturn {
  return {
    node: TABLE_FIELD,
    source: {
      name: fieldName,
      unique
    }
  };
}

export function auto(): MaterialReturn {
  return {
    node: AUTO,
    source: true
  };
}

export function primary(field: string): MaterialReturn {
  return {
    node: PRIMARY,
    source: field
  };
}

// create table
export function table(name: string): MaterialReturn;
export function table(name: string, define?: string): MaterialReturn {
  const options: Table = normalizeTableOptions(name, define);

  function addTableField(node: Node) {
    if (!options.fields) {
      options.fields = [];
    }
    options.fields.push(node.source);
  }

  function push(this: RSA, node: Node) {
    const { name } = node;
    switch (name) {
      case AUTO:
        options.auto = node.source;
        break;
      case PRIMARY:
        options.primaryKey = node.source;
        break;
      case TABLE_FIELD:
        addTableField(node);
        break;
    }
  }
  return {
    push,
    node: TABLE,
    independent: true,
    child: [AUTO, PRIMARY, TABLE_FIELD],
    source: options
  };
}

export function store(info: RSA): MaterialReturn {
  const options = normalizeStoreOptions(info);
  return {
    node: STORE,
    independent: true,
    source: options
  };
}

export function createRoot(dbName: string): MaterialReturn {
  const options: DataBase = {
    dname: dbName
  };
  function addStore(node: Node) {
    if (!options.tables) {
      options.tables = [];
    }
    options.tables = options.tables.concat(node.source);
  }
  function addTable(node: Node) {
    if (!options.tables) {
      options.tables = [];
    }
    options.tables.push(node.source);
  }
  function push(this: RSA, node: Node) {
    const { name } = node;
    switch (name) {
      case VERSION:
        this.version = node.source;
        break;
      case TABLE:
        addTable(node);
        break;
      case STORE:
        addStore(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: [VERSION, TABLE, STORE],
    node: CREATE_ROOT,
    source: options
  };
}

export function action(actionType: AlterTableType): MaterialReturn {
  const options: AlterTableField = {
    action: actionType,
    field: { name: '' }
  };
  function push(this: RSA, node: Node) {
    this.field = node.source;
  }
  return {
    push,
    node: ACTION,
    independent: true,
    child: [TABLE],
    source: options
  };
}

export function actions(actions: Array<AlterTableField>): MaterialReturn {
  return {
    node: ACTIONS,
    independent: true,
    source: actions
  };
}

export function alterRoot(tableName: string): MaterialReturn {
  const options: AlterTable = {
    name: tableName,
    actions: []
  };
  function addAction(node: Node) {
    if (!options.actions) {
      options.actions = [];
    }
    options.actions.push(node.source);
  }
  function push(this: RSA, node: Node) {
    const { name } = node;
    switch (name) {
      case ACTIONS:
        options.actions = node.source;
        break;
      case ACTION:
        addAction(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: [ACTIONS, ACTION],
    node: ALTER,
    source: options
  };
}
