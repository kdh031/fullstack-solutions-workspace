import { Component } from '@angular/core';
import { SearchComponent } from './components/search/search.component';
// import { TwoSumComponent } from './components/twosum/twosum.component'; // 1. IMPORT IT HERE

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SearchComponent],//, TwoSumComponent], // 2. ADD IT TO THIS ARRAY
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  activeTab: string = 'search';

  setActiveTab(tabName: string): void {
    console.log('Tab switched to:', tabName);
    this.activeTab = tabName;
  }
}