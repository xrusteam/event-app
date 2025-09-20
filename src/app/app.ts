import { OverlayModule } from '@angular/cdk/overlay';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.scss',
  imports: [RouterOutlet, OverlayModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
