
import { OrderManager } from './orderManager';
import { StandardOrderProcessor, ExpressOrderProcessor, ReadOnlyOrderProcessor } from './processors';
import { MySQLRepository, ComplexTaxCalculator, EmailNotifier, PdfReporter } from './services';

// Dependencias concretas (inyectadas)
const repo = new MySQLRepository();
const tax = new ComplexTaxCalculator();
const mail = new EmailNotifier();
const pdf = new PdfReporter();

// Registro de procesadores (OCP)
const processors = new Map<string, any>([
  ["Standard", new StandardOrderProcessor(repo, tax, mail, pdf)],
  ["Express", new ExpressOrderProcessor(repo, tax, mail, pdf)],
  ["ReadOnly", new ReadOnlyOrderProcessor()]
]);

const manager = new OrderManager(processors);

// Ejecutar
manager.handle({ id: 1, type: "Standard" });
manager.handle({ id: 2, type: "ReadOnly" });
