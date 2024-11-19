import { drop_stmt } from './action/drop.peggy';
import { create_stmt } from './action/create.peggy';
import { alter_stmt } from './action/alter.peggy';

cmd_stmt
  = drop_stmt
  / create_stmt
//   / rename_stmt
  / alter_stmt
