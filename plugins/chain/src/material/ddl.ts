import {
  AlterTable,
  AlterTableField,
  AlterTableType,
  DataBase,
  MaterialReturn,
  Table
} from '@dswda/types';
import { Node, readNodeSource } from './Node';
import {
  normalizeStoreOptions,
  normalizeTableOptions,
  StoreInfo
} from '@dswda/shared';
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
    options.fields.push(
      readNodeSource<NonNullable<Table['fields']>[number]>(node)
    );
  }

  function push(this: Table, node: Node) {
    const { name } = node;
    switch (name) {
      case AUTO:
        this.auto = readNodeSource<Table['auto']>(node);
        break;
      case PRIMARY:
        this.primaryKey = readNodeSource<Table['primaryKey']>(node);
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

export function store(info: StoreInfo): MaterialReturn {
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
    options.tables = options.tables.concat(readNodeSource<Table[]>(node));
  }
  function addTable(node: Node) {
    if (!options.tables) {
      options.tables = [];
    }
    options.tables.push(readNodeSource<Table>(node));
  }
  function push(this: DataBase, node: Node) {
    const { name } = node;
    switch (name) {
      case VERSION:
        this.version = readNodeSource<DataBase['version']>(node);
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
  function push(this: AlterTableField, node: Node) {
    this.field = readNodeSource<AlterTableField['field']>(node);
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
    options.actions.push(readNodeSource<AlterTable['actions'][number]>(node));
  }
  function push(this: AlterTable, node: Node) {
    const { name } = node;
    switch (name) {
      case ACTIONS:
        this.actions = readNodeSource<AlterTable['actions']>(node);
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
