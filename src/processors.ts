
import { Order } from './order';
import { OrderProcessor, OrderRepository, TaxCalculator, Notifier, Reporter } from './interfaces';

// Aplica SRP, DIP y OCP.
export class StandardOrderProcessor implements OrderProcessor {
  constructor(
    private repo: OrderRepository,
    private tax: TaxCalculator,
    private notifier: Notifier,
    private reporter: Reporter
  ) {}

  process(order: Order): void {
    console.log("Procesando orden STANDARD...");
    this.tax.calculate(order);
    this.repo.save(order);
    this.notifier.notify(order);
    this.reporter.generate(order);
  }
}

export class ExpressOrderProcessor implements OrderProcessor {
  constructor(
    private repo: OrderRepository,
    private tax: TaxCalculator,
    private notifier: Notifier,
    private reporter: Reporter
  ) {}

  process(order: Order): void {
    console.log("Procesando orden EXPRESS...");
    this.tax.calculate(order);
    this.repo.save(order);
    this.notifier.notify(order);
    this.reporter.generate(order);
  }
}

// Cumple LSP: no rompe expectativas.
export class ReadOnlyOrderProcessor implements OrderProcessor {
  process(order: Order): void {
    console.log("Orden READ-ONLY: no se almacena ni se envía nada.");
  }
}
