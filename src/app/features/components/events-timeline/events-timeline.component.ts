import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
} from '@angular/core';
import {
  EventData,
  EventObject,
} from '../../events/interfaces/event-object.interface';
import { EventTypes } from '../../events/enums/event-type.enum';
import { toMilliseconds } from './helpers/event-date.helper';
import { TooltipDirective } from '../../../shared/directives/tooltip.directive';
import { DatePipe } from '@angular/common';
import { EventTypeLabelPipe } from './pipes/event-type-label.pipe';

const colorsMap: Map<EventTypes, string> = new Map<EventTypes, string>([
  [EventTypes.NORMAL, '#4CAF50'],
  [EventTypes.DANGEROUS, '#FFC107'],
  [EventTypes.CRITICAL, '#F44336'],
]);

@Component({
  standalone: true,
  selector: 'app-events-timeline',
  templateUrl: './events-timeline.component.html',
  styleUrl: './events-timeline.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TooltipDirective, DatePipe, EventTypeLabelPipe],
})
export class EventsTimelineComponent {
  public eventData: InputSignal<EventData> = input.required<EventData>();

  public readonly eventIntervals = computed(() => {
    const intervalDates = this.eventData().intervalDates;

    const startIntervalMs = toMilliseconds(intervalDates.dateStart);
    const endIntervalMs = toMilliseconds(intervalDates.dateEnd);

    return this.eventData().events.map((e) =>
      this.mapEventInterval(e, startIntervalMs, endIntervalMs)
    );
  });

  public computeStyles(
    eventInterval: {
      position: number;
      length: number;
      color?: string;
    },
    first: boolean,
    last: boolean
  ): Record<string, string> {
    return {
      left: `${eventInterval.position}%`,
      width: `${eventInterval.length}%`,
      'background-color': eventInterval.color || '',
      'border-top-left-radius': this.radiusByCondition(first),
      'border-bottom-left-radius': this.radiusByCondition(first),
      'border-top-right-radius': this.radiusByCondition(last),
      'border-bottom-right-radius': this.radiusByCondition(last),
    };
  }

  radiusByCondition(condition: boolean): string {
    const radius = '16px';
    return `${condition ? radius : '0'}`;
  }

  private mapEventInterval = (
    eventInfo: EventObject,
    startIntervalMs: number,
    endIntervalMs: number
  ) => {
    const eventStartMilliseconds = toMilliseconds(eventInfo.dateStart);
    const eventEndMilliseconds = toMilliseconds(eventInfo.dateEnd);

    const position = this.calculatePosition(
      eventStartMilliseconds,
      startIntervalMs,
      endIntervalMs
    );
    const length = this.calculateLength(
      eventStartMilliseconds,
      eventEndMilliseconds,
      startIntervalMs,
      endIntervalMs
    );
    const color = colorsMap.get(eventInfo.type);

    return {
      id: `${eventInfo.dateStart}${eventInfo.dateEnd}`,
      data: {
        position,
        length,
        color,
      },
      info: eventInfo,
    };
  };

  private calculatePosition(
    eventStartMilliseconds: number,
    startIntervalMilliseconds: number,
    endIntervalMilliseconds: number
  ): number {
    return (
      ((eventStartMilliseconds - startIntervalMilliseconds) /
        (endIntervalMilliseconds - startIntervalMilliseconds)) *
      100
    );
  }

  private calculateLength(
    eventStartMilliseconds: number,
    eventEndMilliseconds: number,
    startIntervalMilliseconds: number,
    endIntervalMilliseconds: number
  ) {
    return (
      ((eventEndMilliseconds - eventStartMilliseconds) /
        (endIntervalMilliseconds - startIntervalMilliseconds)) *
      100
    );
  }
}
