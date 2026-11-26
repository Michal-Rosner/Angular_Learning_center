import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

export interface RegistrationFormData {
  fullName: string;
  phone: string;
  email: string;
  book: string;
  pickupDate: string;
  notes: string;
  agreeTerms: boolean;
}

@Component({
  selector: 'app-registration',
  imports: [FormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
  books: string[] = [
    'מבוא לאנגולר',
    'יסודות TypeScript',
    'מבני נתונים ואלגוריתמים',
    'עבודה עם Git',
  ];

  showDebug = false;

  private readonly initialData: RegistrationFormData = {
    fullName: '',
    phone: '',
    email: '',
    book: '',
    pickupDate: '',
    notes: '',
    agreeTerms: false,
  };

  registrationData: RegistrationFormData = { ...this.initialData };

  // מסמן שניסו לשלוח את הטופס
  submitted = false;

  // מסמן שהשליחה הצליחה (רק כשהטופס תקין)
  isSubmittedSuccess = false;

  onSubmit(form: NgForm): void {
    this.submitted = true;
    this.showDebug = true;

    // ניסיון שליחה לא תקין: מסמנים את כל השדות כ-touched כדי שיופיעו הודעות שגיאה ליד כל שדה
    if (form.invalid) {
      this.isSubmittedSuccess = false;
      form.control.markAllAsTouched();
      return;
    }

    // שליחה תקינה: מציגים הודעת הצלחה וסיכום הזמנה ומשאירים את הנתונים בטופס
    this.isSubmittedSuccess = true;
    console.log('ההזמנה נשלחה בהצלחה:', this.registrationData);
  }

 resetForm(form?: NgForm): void {
    // מחזירים את אובייקט הנתונים לערכים ההתחלתיים
    this.registrationData = { ...this.initialData };

    // מאפסים את דגלי השליחה כדי שלא יופיעו הודעות שגיאה או הודעת הצלחה
    this.submitted = false;
    this.isSubmittedSuccess = false;

    // מאפסים את מצב ה-NgForm (touched, dirty, submitted, errors)
    form?.resetForm(this.initialData);
  }
}