# Refactoring-with-SOLID-Principles

Este proyecto contiene las **actividades practicas de Refactoring-with-SOLID-Principles** pedidas en el enunciado.  
Implementada en **TypeScript**.
---

## Instalacion
Clona el repositorio:
```bash
git https://github.com/lauferreyra/Refactoring-with-SOLID-Principles.git
cd Refactoring-with-SOLID-Principles
 ``` 
## Instalar y ejecutar
```bash
npm install
npm run build
npm run start
```
---

## Evaluacion Teorica
Problemas en el codigo orginal:
•	La clase hacía demasiadas cosas (procesar órdenes, guardar en BD, calcular impuestos, enviar mails, generar reportes). (no cumple SRP)
•	Agregar un nuevo tipo de orden obligaba a modificar un bloque de if/else. (no cumple OCP)
•	Existía una subclase (ReadOnlyOrderManager) que rompía comportamiento esperado lanzando errores. (no cumple LSP)
•	La interfaz obligaba a implementar métodos que algunas clases no necesitaban. (no cumple ISP)
•	La lógica dependía directamente de MySQL y no podía desacoplarse ni testearse fácilmente. (no cumple DIP)

Explicación de los principios SOLID aplicados:
# SRP - Single Responsibility Principle 
El SRP dice que una clase debería tener una sola razón para cambiar. En el código original, OrderManager tenía múltiples responsabilidades: lógica de negocio, persistencia, cálculos de impuestos, envío de mails y generación de PDFs.
Esto hace que la clase se vuelva difícil de mantener y probar.
Solución aplicada:
Dividí cada responsabilidad en clases diferentes:
•	ComplexTaxCalculator calcula impuestos.
•	MySQLRepository se encarga de la persistencia.
•	EmailNotifier envía mails.
•	PdfReporter genera el reporte.
•	Los procesadores (StandardOrderProcessor, ExpressOrderProcessor, etc.) se dedican exclusivamente a procesar sus órdenes.
Cada clase quedó con una responsabilidad clara y acotada.
Al separar las responsabilidades, el código se vuelve más fácil de mantener y entender. Si cambia la forma de calcular impuestos, por ejemplo, no tengo que modificar la lógica de procesamiento ni la parte de persistencia. Además, cada componente puede ser testeado de forma aislada.
# OCP - Open/Closed Principle 
El OCP dice que un módulo debe estar abierto a extensión, pero cerrado a modificación.
En el diseño original, si se agregaba un tipo nuevo de orden, había que editar un if/else en processOrder, lo cual va directamente en contra de OCP.
Solución aplicada:
Se creó una interfaz OrderProcessor y se diseñó una clase diferente para cada tipo de orden.
OrderManager no tiene condicionales: simplemente recibe un mapa de procesadores.
El sistema ahora puede extenderse sin modificar código ya existente. Si aparece un nuevo tipo de orden, basta con crear una nueva clase que implemente la interfaz OrderProcessor y registrarla. Esto reduce riesgos de introducir errores y permite que el sistema crezca de manera ordenada.
# LSP - Liskov Substitution Principle
El LSP dice que una subclase debe poder ser utilizada como si fuera su clase base, sin romper nada.
El código original violaba este principio porque ReadOnlyOrderManager sobrescribía saveToMySQL() para lanzar una excepción.
Esto hace que el sistema falle cuando se usa la subclase en lugar de la clase padre.
Solución aplicada:
En vez de heredar, se creó un tipo de procesador específico para órdenes de solo lectura (ReadOnlyOrderProcessor), que cumple el contrato sin lanzar errores inesperados.
De esta forma, ninguna subclase rompe comportamiento.
Ahora cualquier procesador puede utilizarse de forma intercambiable sin generar fallas. Las clases cumplen lo que prometen y el comportamiento es consistente en todo el sistema.
# ISP - Interface Segregation Principle 
La interfaz original (ISuperOrderProcessor) era demasiado grande: obligaba a implementar métodos como saveToMySQL, sendEmailConfirmation o generatePDFReport, incluso para clases que no necesitaban hacer eso.
Esto provocaba implementaciones vacías o con comportamiento incorrecto.
Solución aplicada:
Se dividió la interfaz en varias más pequeñas:
•	OrderProcessor
•	TaxCalculator
•	OrderRepository
•	Notifier
•	Reporter
Cada clase implementa únicamente lo que realmente necesita. Esto evita métodos vacíos, reduce acoplamiento innecesario y hace que las interfaces sean más claras y fáciles de usar.
# DIP - Dependency Inversion Principle
El DIP recomienda que las clases de alto nivel no dependan directamente de implementaciones concretas, sino de abstracciones.
En el código original, OrderManager dependía directamente de MySQLDatabase. Esto hacía difícil cambiar la base de datos o hacer tests sin conexión real.
Solución aplicada:
Ahora OrderManager y los procesadores dependen de la interfaz OrderRepository, no de MySQL.
La implementación concreta (MySQLRepository) se inyecta desde afuera.
El código queda totalmente desacoplado de la base de datos concreta. Ahora se puede cambiar la implementación (MySQL, Postgres o Mongo) sin modificar la lógica de negocio. Esto facilita las pruebas unitarias.

Aplicar SOLID permitió transformar una clase monolítica difícil de mantener en un sistema modular, extensible y fácil de probar. Cada componente tiene un propósito claro, las dependencias están desacopladas y el comportamiento es consistente. Esto hace que el código sea más robusto, escalable y sencillo de evolucionar.