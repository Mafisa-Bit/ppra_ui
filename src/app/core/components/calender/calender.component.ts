

import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { AddCalenderEventComponent } from 'src/app/core/modals/add-calender-event/add-calender-event.component';
import { MatDialog } from '@angular/material/dialog';
import { storeService } from 'src/app/services/store-service/store.service';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-calender',
  standalone: true,
  imports: [
    MatButtonModule,
    CommonModule,
    MatIconModule,
    NgClass,
    FormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatMenuModule
  ],
  templateUrl: './calender.component.html',
  styleUrl: './calender.component.css'
})
export class CalenderComponent {

  constructor(private dialog: MatDialog, private store: storeService) {}
  // ...existing code...

  // Helper for template to check if a date string is today (yyyy-mm-dd)
  isTodayStr(dateStr: string): boolean {
    if (!dateStr) return false;
    const today = this.today;
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    return dateStr === todayStr;
  }
  filter = 1; // 1: Monthly, 2: Weekly, 3: Daily
  today = new Date();
  currentDate = new Date(); // Tracks the current view (month/week/day)
  calendarWeeks: any[] = [];
  calendarDays: any[] = [];
  calendarDay: any = null;
  events: any[] = [];



  setFilter(tab: number) {
    this.filter = tab;
    this.currentDate = new Date(this.today); // Reset to today on filter switch
    this.updateCalendar();
  }

  prev() {
    if (this.filter === 1) {
      // Monthly
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
    } else if (this.filter === 2) {
      // Weekly
      this.currentDate = new Date(this.currentDate);
      this.currentDate.setDate(this.currentDate.getDate() - 7);
    } else {
      // Daily
      this.currentDate = new Date(this.currentDate);
      this.currentDate.setDate(this.currentDate.getDate() - 1);
    }
    this.updateCalendar();
  }

  next() {
    if (this.filter === 1) {
      // Monthly
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
    } else if (this.filter === 2) {
      // Weekly
      this.currentDate = new Date(this.currentDate);
      this.currentDate.setDate(this.currentDate.getDate() + 7);
    } else {
      // Daily
      this.currentDate = new Date(this.currentDate);
      this.currentDate.setDate(this.currentDate.getDate() + 1);
    }
    this.updateCalendar();
  }

  goToday() {
    this.currentDate = new Date(this.today);
    this.updateCalendar();
  }

  updateCalendar() {
    if (this.filter === 1) {
      this.generateCalendarMonth(this.currentDate);
    } else if (this.filter === 2) {
      this.generateCalendarWeek(this.currentDate);
    } else {
      this.generateCalendarDay(this.currentDate);
    }
  }

  generateCalendarMonth(date: Date) {
    const year = date.getFullYear();
    const m = date.getMonth() + 1;
    const firstDay = new Date(year, m - 1, 1);
    const lastDay = new Date(year, m, 0);
    const weeks: any[] = [];
    let week: any[] = [];
    let dayOfWeek = firstDay.getDay();
    for (let i = 0; i < dayOfWeek; i++) {
      week.push({ date: '', events: [] });
    }
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const dateStr = `${year}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const events = this.events.filter(e => e.date === dateStr);
      week.push({ date: d, dateStr, events });
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }
    if (week.length > 0) {
      while (week.length < 7) week.push({ date: '', events: [] });
      weeks.push(week);
    }
    this.calendarWeeks = weeks;
  }

  generateCalendarWeek(date: Date) {
    // Find Sunday of the week
    const start = new Date(date);
    start.setDate(start.getDate() - start.getDay());
    const days: any[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const events = this.events.filter(e => e.date === dateStr);
      days.push({ date: d.getDate(), dateStr, events, isToday: this.isToday(d) });
    }
    this.calendarDays = days;
  }

  generateCalendarDay(date: Date) {
    const d = new Date(date);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const events = this.events.filter(e => e.date === dateStr);
    this.calendarDay = { date: d.getDate(), dateStr, events, isToday: this.isToday(d) };
  }

  isToday(date: Date) {
    return date.getFullYear() === this.today.getFullYear() &&
      date.getMonth() === this.today.getMonth() &&
      date.getDate() === this.today.getDate();
  }
  




  
  setCommitteeEvents() {
    let list = [
      {
        date: '2025-11-13',
        title: 'Year End Function',
        type: 'Event',
        time: '18:00 - 22:00'
      },
      {
        date: '2025-11-25',
        title: 'John\'s Birthday',
        type: 'Birthday',
        time: '00:00 - 23:59'
      },
      {
        date: '2025-12-08',
        title: 'Evidence\'s Birthday',
        type: 'Birthday',
        time: '00:00 - 23:59'
      }
    ];
    this.events = list.map((r: any) => {
      return {
        date: r.date,
        title: r.title,
        type: r.type.toLowerCase(),
        time: r.time
      };
    });
  }
  ngOnInit() {
    this.currentDate = new Date(this.today);
    this.setCommitteeEvents();
    this.updateCalendar();
  }

}
