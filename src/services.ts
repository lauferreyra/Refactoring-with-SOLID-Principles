
import { Order } from './order';
import { OrderRepository, TaxCalculator, Notifier, Reporter } from './interfaces';

export class MySQLRepository implements OrderRepository {
  save(order: Order): void {
    console.log("Guardando orden en la base de datos...");
  }
}

export class ComplexTaxCalculator implements TaxCalculator {
  calculate(order: Order): void {
    console.log("Calculando impuestos...");
  }
}

export class EmailNotifier implements Notifier {
  notify(order: Order): void {
    console.log("Enviando mail...");
  }
}

export class PdfReporter implements Reporter {
  generate(order: Order): void {
    console.log("Generando reporte PDF...");
  }
}
