import { __, literal, KW_NOT, KW_LIKE } from '../common.peggy';

like_op_right
  = op:like_op __ right:(literal) {
      return {
        attr: 'like',
        value: right
      }
    }

like_op
  = nk:(KW_NOT __ KW_LIKE) { return nk[0] + ' ' + nk[2]; }
  / KW_LIKE
