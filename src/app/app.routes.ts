import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Messages } from './components/messages/messages';
import { CoursesListComponent } from './components/courses-list/courses-list';
import { CourseDetailComponent } from './components/course-detail/course-detail';
import { Contact } from './components/contact/contact';
import { Registration } from './components/registration/registration';

export const routes: Routes = [
  { path: '', component: Home },               // דף הבית ברירת מחדל
  { path: 'home', redirectTo: '', pathMatch: 'full' },  // הפניה לבית אם מקלידים /home
  { path: 'messages', component: Messages },   // עמוד הודעות
  { path: 'courses', component: CoursesListComponent }, // רשימת קורסים
  { path: 'courses/:id', component: CourseDetailComponent }, // מסך פרטי קורס לפי מזהה
  { path: 'contact', component: Contact },     // עמוד יצירת קשר
  { path: 'lessons', redirectTo: 'courses', pathMatch: 'full' },
  { path: 'registration', component: Registration },
  { path: '**', redirectTo: '' }          // עמוד 404 - חייב להיות תמיד בסוף!
];