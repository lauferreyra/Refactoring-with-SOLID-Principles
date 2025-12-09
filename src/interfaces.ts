import { Order } from "./order";

export interface OrderProcessor {
  process(order: Order): void;
}

export interface TaxCalculator {
  calculate(order: Order): void;
}

export interface OrderRepository {
  save(order: Order): void;
}

export interface Notifier {
  notify(order: Order): void;
}

export interface Reporter {
  generate(order: Order): void;
}
