import { EventTypes } from '../enums/event-type.enum';
import { IntervalDates } from './interval-dates.interface';

export interface EventObject {
  dateStart: string;
  dateEnd: string;
  type: EventTypes;
}

export interface EventData {
  events: EventObject[];
  intervalDates: IntervalDates;
}
