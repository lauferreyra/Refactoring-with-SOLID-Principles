
import { Order } from './order';
import { OrderProcessor } from './interfaces';

// Aplica OCP y DIP.
export class OrderManager {
  constructor(private processors: Map<string, OrderProcessor>) {}

  handle(order: Order): void {
    const processor = this.processors.get(order.type);
    if (!processor) throw new Error("Tipo no soportado");
    processor.process(order);
  }
}
