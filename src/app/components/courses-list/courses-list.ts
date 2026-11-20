import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Course } from '../course.model';
import { CourseService } from '../../services/course';

@Component({
  selector: 'app-courses-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './courses-list.html',
  styleUrl: './courses-list.css'
})
export class CoursesListComponent implements OnInit {
  courses: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    // שליפת הקורסים מהסרביס בעליית הקומפננטה
    this.courses = this.courseService.getCourses();
  }
}