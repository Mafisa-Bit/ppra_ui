import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class dateUtilsService {

  /**
   * Returns the current date and time in the format: `YYYY-MM-DD HH:MM:SS`.
   * Time is displayed in 24-hour format.
   * @returns The current date and time as a formatted string.
   */
  getCurrentDate(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }

  /**
   * Formats a given date/time input into a standard string format: `YYYY-MM-DD HH:MM` or `YYYY-MM-DD`.
   * If the input is `null`, `undefined`, or an empty string, the original value is returned.
   * Otherwise, the input is parsed as a date and formatted accordingly.
   * @param dateTime - The date/time value to format. Can be a string, number, or Date object.
   * @param showTime - Optional flag to include time in the output (default: true).
   * @returns The formatted date string in `YYYY-MM-DD HH:MM` or `YYYY-MM-DD` format, or the original value if input is invalid.
   */
  getStandardDateFormat(dateTime: any, showTime: boolean = true) {
    if (dateTime == null || dateTime === '' || dateTime === undefined) {
      return dateTime;
    }
    
    let date: any;
    
    // Check if the input is in DD/MM/YYYY format
    if (typeof dateTime === 'string' && /^\d{2}\/\d{2}\/\d{4}/.test(dateTime)) {
      let parts:any = dateTime.split('/');
      // Convert DD/MM/YYYY to a format that Date constructor can parse
      date = new Date(parts[2], parts[1] - 1, parts[0]);
    } else {
      date = new Date(dateTime);
    }
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return dateTime;
    }
    
    let formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    
    if (showTime) {
      formattedDate += ` ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    }
    
    return formattedDate;
  }
}


