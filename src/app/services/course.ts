import { Injectable } from '@angular/core';
import { Course } from '../components/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private courses: Course[] = [
    { id: 1, name: 'פיתוח אפליקציות Angular', sessionsCount: 12, instructor: 'ישראל ישראלי' },
    { id: 2, name: 'בסיסי נתונים ו-SQL מתקדם', sessionsCount: 10, instructor: 'שרה כהן' },
    { id: 3, name: 'תכנות מונחה עצמים ב-Java', sessionsCount: 15, instructor: 'דוד לוי' },
    { id: 4, name: 'מבוא לבינה מלאכותית ו-Python', sessionsCount: 8, instructor: 'מיכל אברהמי' }
  ];

  getCourses(): Course[] {
    return this.courses;
  }

  getCourseById(id: number): Course | undefined {
    return this.courses.find(c => c.id === id);
  }
}