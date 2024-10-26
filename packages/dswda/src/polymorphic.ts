import { def } from '@dswda/shared';
import { APP, createDB } from '@dswda/core';

import Chain, { DswdaChain, ProxyInstanceExtraUse } from '@dswda/chain';
import { AbstractDatabaseOptional } from '@dswda/types';

export type Create = (() => DswdaChain) & {
  app: APP<AbstractDatabaseOptional>;
};

export type ChainCreate = (() => Create) & {
  use: ProxyInstanceExtraUse;
};

const chainCreate: ChainCreate = function () {
  const app = createDB();
  const create: Create = function () {
    const chainApp = Chain(app);
    return chainApp as DswdaChain;
  } as Create;
  def(create, 'app', app);
  return create;
} as ChainCreate;
def(chainCreate, 'use', Chain.useChain);

export { chainCreate, Chain };

export * from './index';
