import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

import { EventsService } from './services/events.service';
import { EventData } from './interfaces/event-object.interface';
import { EventsTimelineComponent } from '../components/events-timeline/events-timeline.component';

@Component({
  standalone: true,
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, EventsTimelineComponent],
})
export class EventsComponent {
  private readonly eventsService: EventsService = inject(EventsService);

  public readonly eventsData$: Observable<EventData> =
    this.eventsService.getEvents();
}
