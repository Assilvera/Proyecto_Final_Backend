export interface IJobQueue {
  publish(queue: string, message: any): Promise<void>;
}
