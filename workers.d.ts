declare module 'webworker::*' {
  const WorkerFactory: new () => Worker;
  export default WorkerFactory;
}
