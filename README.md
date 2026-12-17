# BarcodeApp

Bibel-Quiz mit QR-Codes: Auf dem Bildschirm erscheinen neun Codes, die mit einem Scanner (Tastatur-Modus, Enter am Ende) abgeschossen werden.

Die App gibt es auf Russisch und Deutsch, umschaltbar oben rechts. Die Fragen liegen in `src/assets/*.json` (Russisch) und `src/assets/de/*.json` (Deutsch), die übrigen Texte in `src/app/services/sprache/texte.ts`.

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 14 and updated to version 21.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

To serve the build locally run `npm start` and open `http://localhost:8080/`.

## Auf einen Webspace hochladen

`npm run paket` baut `dist/barcode-app.zip` (braucht das Programm `zip`). Den Inhalt entpackt hochladen, in das Hauptverzeichnis oder einen beliebigen Unterordner. Server-Regeln sind nicht nötig.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
