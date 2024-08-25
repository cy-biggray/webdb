const middle1 = (context, next) => {
  if (context.type === 'request') {
    // context.request.data.dname='3333'
  }
  if (context.type === 'response') {
    console.log('lxh---存在response', context);
  }
  console.log('这是一个中间件11', context);

  next();
  console.log('这是一个中间件11---', context);
  return context;
};
const middle2 = (context, next) => {
  console.log('这是一个中间件222', context);
  next();
  console.log('这是一个中间件222----', context);
  return context;
};
