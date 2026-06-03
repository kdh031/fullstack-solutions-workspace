import { Component, inject, ChangeDetectorRef } from '@angular/core'; // ◄── 1. Import ChangeDetectorRef
import { HttpClient } from '@angular/common/http';

interface BackendResponse {
  message: string;
}

@Component({
  selector: 'app-search',
  standalone: true,
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  message: string = 'Click the button to load data...';
  isLoading: boolean = false;

  handleFetch(): void {
    console.log('--- FETCH STARTED ---');
    this.isLoading = true;

    this.http.get<BackendResponse>('http://localhost:8080/api/data')
      .subscribe({
        next: (data) => {
          console.log('Data successfully received from Java:', data);
          
          this.message = data.message;
          this.isLoading = false;

          this.cdr.detectChanges(); 
        },
        error: (error) => {
          console.error('CRITICAL: HTTP Request Failed!', error);
          this.message = 'Failed to connect to backend.';
          this.isLoading = false;
          
          this.cdr.detectChanges(); 
        },
        complete: () => {
          console.log('--- FETCH COMPLETE ---');
        }
      });
  }
}