import { TimerService } from './../../services/timer/timer.service';
import { Subscription } from 'rxjs';
import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  Output,
  EventEmitter,
} from '@angular/core';

@Component({
    selector: 'app-countdown',
    templateUrl: './countdown.component.html',
    styleUrls: ['./countdown.component.scss'],
    standalone: false
})
export class CountdownComponent implements OnInit, OnDestroy {
  @Output()
  readonly countdownAbgelaufen: EventEmitter<boolean> = new EventEmitter<boolean>();

  countdownTime: number = 0;
  countdownPercent: number = 100;
  isShown: boolean = false;

  private countdownSubscription: Subscription | undefined;

  constructor(private timerService: TimerService) {}

  ngOnInit(): void {}

  startCountdown(seconds: number) {
    this.countdownTime = seconds;
    this.isShown = true;

    this.countdownSubscription?.unsubscribe();
    this.countdownSubscription = this.timerService
      .erstelleCountdown(seconds, 1000)
      .subscribe({
        next: (countdown) => {
          this.countdownTime = countdown;
          this.countdownPercent = this.countdownTime / seconds * 100;
        },
        error: (err) => console.error(err),
        complete: () => {
          this.countdownAbgelaufen.emit(true);
          this.isShown = false;
        },
      });
  }

  ngOnDestroy(): void {
    this.countdownSubscription?.unsubscribe();
  }
}
