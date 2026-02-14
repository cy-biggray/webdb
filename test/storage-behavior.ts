import { expect } from 'vitest';
import {
  ResultCode,
  WhereField,
  type DataBaseInfo,
  type DeleteResult,
  type DeleteType,
  type InsertResult,
  type InsertType,
  type OpenDBSuccess,
  type QueryResult,
  type QueryOptions,
  type ResultData,
  type UpdateResult,
  type UpdateType
} from '../packages/types/src';

type StorageUnderTest = {
  initDB(options: DataBaseInfo): Promise<ResultData<OpenDBSuccess>>;
  insert(options: InsertType): Promise<ResultData<InsertResult>>;
  select(options: QueryOptions): Promise<ResultData<QueryResult>>;
  update(options: UpdateType): Promise<ResultData<UpdateResult>>;
  del(options: DeleteType): Promise<ResultData<DeleteResult>>;
};

type CreateStore = () => Promise<StorageUnderTest>;

type BehaviorOptions = {
  dbName: string;
  usersTable: DataBaseInfo['tables'];
};

export async function expectBasicCrudBehavior(
  createStore: CreateStore,
  options: BehaviorOptions
) {
  const db = await createStore();

  await expect(
    db.initDB({
      dname: options.dbName,
      version: 1,
      tables: options.usersTable
    })
  ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

  await expect(
    db.insert({
      into: 'users',
      values: [
        { id: 1, name: 'Alice', age: 18 },
        { id: 2, name: 'Bob', age: 20 }
      ]
    })
  ).resolves.toMatchObject({ type: ResultCode.SUCCESS, result: true });

  await expect(db.select({ from: 'users' })).resolves.toMatchObject({
    type: ResultCode.SUCCESS,
    result: [
      { id: 1, name: 'Alice', age: 18 },
      { id: 2, name: 'Bob', age: 20 }
    ]
  });

  await expect(
    db.update({
      from: 'users',
      set: { age: 21 },
      where: [{ id: { attr: WhereField.EQUAL, value: 2 } }]
    })
  ).resolves.toMatchObject({ type: ResultCode.SUCCESS });

  await expect(db.select({ from: 'users' })).resolves.toMatchObject({
    result: [
      { id: 1, name: 'Alice', age: 18 },
      { id: 2, name: 'Bob', age: 21 }
    ]
  });

  await expect(db.del({ from: 'users' })).resolves.toMatchObject({
    type: ResultCode.SUCCESS,
    result: true
  });

  await expect(db.select({ from: 'users' })).resolves.toMatchObject({
    type: ResultCode.SUCCESS,
    result: []
  });
}

export async function expectBasicWhereBehavior(
  createStore: CreateStore,
  options: BehaviorOptions
) {
  const db = await createStore();

  await db.initDB({
    dname: options.dbName,
    version: 1,
    tables: options.usersTable
  });
  await db.insert({
    into: 'users',
    values: [
      { id: 1, name: 'Alice', age: 18, status: 'active', score: 0 },
      { id: 2, name: 'Bob', age: 20, status: 'inactive', score: 5 },
      { id: 3, name: 'Carol', age: 25, status: 'active', score: 10 },
      { id: 4, name: 'Dave', age: 30, status: 'archived', score: 0 }
    ]
  });

  await expect(
    db.select({
      from: 'users',
      where: [{ age: { attr: WhereField.GREATER_THAN, value: 20 } }]
    })
  ).resolves.toMatchObject({
    result: [
      { id: 3, name: 'Carol' },
      { id: 4, name: 'Dave' }
    ]
  });

  await expect(
    db.select({
      from: 'users',
      where: [{ age: { attr: WhereField.BETWEEN, value: [20, 25] } }]
    })
  ).resolves.toMatchObject({
    result: [
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Carol' }
    ]
  });

  await expect(
    db.select({
      from: 'users',
      where: [{ name: { attr: WhereField.LIKE, value: 'a' } }]
    })
  ).resolves.toMatchObject({
    result: [
      { id: 3, name: 'Carol' },
      { id: 4, name: 'Dave' }
    ]
  });

  await expect(
    db.select({
      from: 'users',
      where: [
        { status: { attr: WhereField.IN, value: ['active', 'archived'] } }
      ]
    })
  ).resolves.toMatchObject({
    result: [{ id: 1 }, { id: 3 }, { id: 4 }]
  });

  await expect(
    db.select({
      from: 'users',
      where: [
        {
          status: { attr: WhereField.EQUAL, value: 'active' },
          age: { attr: WhereField.GREATER_THAN, value: 20 }
        }
      ]
    })
  ).resolves.toMatchObject({
    result: [{ id: 3, name: 'Carol' }]
  });

  await expect(
    db.select({
      from: 'users',
      where: [
        { age: { attr: WhereField.LESS_THAN, value: 20 } },
        { name: { attr: WhereField.EQUAL, value: 'Dave' } }
      ]
    })
  ).resolves.toMatchObject({
    result: [
      { id: 1, name: 'Alice' },
      { id: 4, name: 'Dave' }
    ]
  });

  await expect(
    db.select({
      from: 'users',
      where: [{ score: { attr: WhereField.EQUAL, value: 0 } }]
    })
  ).resolves.toMatchObject({
    result: [
      { id: 1, score: 0 },
      { id: 4, score: 0 }
    ]
  });
}
