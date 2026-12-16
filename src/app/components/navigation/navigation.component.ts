import { SpracheService } from 'src/app/services/sprache/sprache.service';
import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-navigation',
    templateUrl: './navigation.component.html',
    styleUrls: ['./navigation.component.scss'],
    standalone: false
})
export class NavigationComponent implements OnInit {

  constructor(readonly sprache: SpracheService) { }

  ngOnInit(): void {
  }

}
