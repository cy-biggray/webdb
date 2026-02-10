import { Constructor } from '@dswda/core';
import { objectIterator } from '@dswda/shared';
import SelectChain from './chain/select-chain';
import InsertChain from './chain/insert-chain';
import UpdateChain from './chain/update-chain';
import DeleteChain from './chain/delete-chain';
import CreateChain from './chain/create-chain';
import AlterChain from './chain/alter-chain';

/** @public */
export type ChainMethod = Record<string, Constructor>;

/** @internal */
export const startMethod: ChainMethod = {
  select: SelectChain,
  insert: InsertChain,
  update: UpdateChain,
  del: DeleteChain,
  create: CreateChain,
  alter: AlterChain
};

/** @public */
export type ChainPlugin = Array<ChainMethod>;

objectIterator<ChainMethod>(startMethod);

/** @internal */
export function updateStartMethods(plugins: ChainMethod) {
  for (const name in plugins) {
    const method = plugins[name];
    startMethod[name] = method;
  }
  objectIterator<ChainMethod>(startMethod);
}
