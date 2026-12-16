import { EinstellungenComponent } from './views/einstellungen/einstellungen.component';
import { ExplosionComponent } from './components/explosion/explosion.component';
import { NgModule, Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavigationComponent } from './components/navigation/navigation.component';
import { GameSelectorComponent } from './views/game-selector/game-selector.component';
import { GameStatisticsComponent } from './components/game-statistics/game-statistics.component';
import { FruechteDesGeistesComponent } from './views/fruechte-des-geistes/fruechte-des-geistes.component';
import { ApostelnComponent } from './views/aposteln/aposteln.component';
import { SauberUnsauberComponent } from './views/sauber-unsauber/sauber-unsauber.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { SpielfeldComponent } from './components/spielfeld/spielfeld.component';
import { SpielerdatenComponent } from './components/spielerdaten/spielerdaten.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CountdownComponent } from './components/countdown/countdown.component';
import { QrFrageAnzeigeComponent } from './components/qr-frage-anzeige/qr-frage-anzeige.component';
import { QRCodeComponent } from 'angularx-qrcode';
import { ZwischensummePipe } from './pipes/zwischensumme/zwischensumme.pipe';
import { KorrekteAntwortenPipe } from './pipes/korrekte-antworten/korrekte-antworten.pipe';
import { FalscheAntwortenPipe } from './pipes/falsche-antworten/falsche-antworten.pipe';
import { RecordViewComponent } from './views/record-view/record-view.component';

@NgModule({ declarations: [
        AppComponent,
        NavigationComponent,
        GameSelectorComponent,
        GameStatisticsComponent,
        FruechteDesGeistesComponent,
        ApostelnComponent,
        SauberUnsauberComponent,
        SpielfeldComponent,
        SpielerdatenComponent,
        CountdownComponent,
        QrFrageAnzeigeComponent,
        ExplosionComponent,
        ZwischensummePipe,
        KorrekteAntwortenPipe,
        FalscheAntwortenPipe,
        RecordViewComponent,
        EinstellungenComponent,
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        ReactiveFormsModule,
        QRCodeComponent], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class AppModule {}
