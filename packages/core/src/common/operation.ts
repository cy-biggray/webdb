import type { MiddleContext, MiddleContextResult } from '@dswda/shared';
import type {
  DataBaseInfo,
  ResultData,
  TableDefine,
  collectionMethod
} from '@dswda/types';

export type OperationArgs = MiddleContextResult<unknown[]>['data'];

export type DatabaseEntryArgs =
  | [options: DataBaseInfo]
  | [db: string]
  | [db: string, fieldInfo: TableDefine]
  | [db: string, fieldInfo: TableDefine, version: number];

export type RequestOperationContext = MiddleContext<OperationArgs>;

export type ExecuteDb = <R = unknown>(
  type: collectionMethod,
  data: OperationArgs,
  useWorker?: boolean
) => Promise<ResultData<R>>;
