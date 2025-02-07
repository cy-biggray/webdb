import {
  AlterTable,
  DataBase,
  MaterialReturn,
  RSA,
  TableFieldMeta
} from '@dswda/types';
import { Node } from './Node';

// 版本号
export function version(v: number): MaterialReturn {
  return {
    node: 'version',
    independent: true,
    source: v
  };
}

// create table
export function table(name: string): MaterialReturn {
  const options: TableFieldMeta = {
    name
  };

  function push(this: RSA, node: Node) {
    console.log(1);
  }
  return {
    push,
    node: 'table',
    independent: true,
    child: ['auto', 'type', 'unique', 'primary'],
    source: options
  };
}

export function createRoot(dbName: string): MaterialReturn {
  const options: DataBase = {
    dname: dbName
  };
  function addTable(node: Node) {}
  function push(this: RSA, node: Node) {
    const { name } = node;
    switch (name) {
      case 'version':
        this.version = node.source;
        break;
      case 'table':
        addTable(node);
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

export function alterRoot(tableName: string): MaterialReturn {
  const options: AlterTable = {
    name: tableName,
    actions: []
  };
  function push(this: RSA, node: Node) {}
  return {
    push,
    independent: true,
    child: ['version', 'table', 'store'],
    node: 'alter',
    source: options
  };
}
