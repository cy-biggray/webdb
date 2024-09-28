# @dswda/pffe
1. 没有处理页面间的循环引用。 循环引用会造成解析引擎一直循环解析。
2. 不支持完整的模块引用。不利于tree shake. eg: import test from './test.pffe';
