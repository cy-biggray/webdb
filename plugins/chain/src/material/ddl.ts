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
import { normalizeStoreOptions, normalizeTableOptions } from './utils';

// 版本号
export function version(v: number): MaterialReturn {
  return {
    node: 'version',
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
    node: 'tableField',
    source: {
      name: fieldName,
      unique
    }
  };
}

export function auto(): MaterialReturn {
  return {
    node: 'auto',
    source: true
  };
}

export function primary(field: string): MaterialReturn {
  return {
    node: 'primary',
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
      case 'auto':
        options.auto = node.source;
        break;
      case 'primary':
        options.primaryKey = node.source;
        break;
      case 'tableField':
        addTableField(node);
        break;
    }
  }
  return {
    push,
    node: 'table',
    independent: true,
    child: ['auto', 'primary', 'tableField'],
    source: options
  };
}

export function store(info: RSA): MaterialReturn {
  const optinos = normalizeStoreOptions(info);
  return {
    node: 'store',
    independent: true,
    source: optinos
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
      case 'version':
        this.version = node.source;
        break;
      case 'table':
        addTable(node);
        break;
      case 'store':
        addStore(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: ['version', 'table', 'store'],
    node: 'createRoot',
    source: options
  };
}

export function action(action: AlterTableType): MaterialReturn {
  const optinos: AlterTableField = {
    action,
    field: { name: '' }
  };
  function push(this: RSA, node: Node) {
    this.field = node.source;
  }
  return {
    push,
    node: 'action',
    independent: true,
    child: ['table'],
    source: optinos
  };
}

export function actions(actions: Array<AlterTableField>): MaterialReturn {
  return {
    node: 'actions',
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
      case 'actions':
        options.actions = node.source;
        break;
      case 'action':
        addAction(node);
        break;
    }
  }
  return {
    push,
    independent: true,
    child: ['action', 'actions'],
    node: 'alter',
    source: options
  };
}
