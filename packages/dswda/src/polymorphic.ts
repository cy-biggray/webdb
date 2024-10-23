import { def } from '@dswda/shared';
import { createDB } from '@dswda/core';
import Chain, { DswdaChain } from '@dswda/chain';

function chainCreate() {
  const app = createDB();
  def(app, 'useChain', Chain.useChain);
  function create() {
    const chainApp = Chain(app);
    return chainApp as DswdaChain;
  }
  create.app = app;
  def(create, 'app', app);
  return create;
}

export { chainCreate, Chain };

export * from './index';
