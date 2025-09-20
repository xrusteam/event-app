import { Pipe, PipeTransform } from '@angular/core';
import { EventTypes } from '../../../events/enums/event-type.enum';

@Pipe({
  standalone: true,
  name: 'eventTypeLabel',
})
export class EventTypeLabelPipe implements PipeTransform {
  transform(value: EventTypes): string {
    switch (value) {
      case EventTypes.NORMAL:
        return 'Normal';
      case EventTypes.DANGEROUS:
        return 'Dangerous';
      case EventTypes.CRITICAL:
        return 'Critical';
      default:
        return value;
    }
  }
}
