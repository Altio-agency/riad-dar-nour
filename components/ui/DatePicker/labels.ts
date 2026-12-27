export interface DatePickerLabels {
  checkIn: string;
  checkOut: string;
  addDate: string;
  selectDates: string;
  selectCheckOut: string;
  prevMonth: string;
  nextMonth: string;
  clearDates: string;
  done: string;
  nightsOne: string;
  nightsMany: string;
}

export const defaultLabels: DatePickerLabels = {
  checkIn: 'Check-in',
  checkOut: 'Check-out',
  addDate: 'Add date',
  selectDates: 'Select your dates',
  selectCheckOut: 'Now choose your check-out date',
  prevMonth: 'Previous month',
  nextMonth: 'Next month',
  clearDates: 'Clear dates',
  done: 'Done',
  nightsOne: '1 night',
  nightsMany: '{count} nights',
};
