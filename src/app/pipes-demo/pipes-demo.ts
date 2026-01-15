import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, map, Observable } from 'rxjs';

// Senior Dev Tip: Define interfaces for your data to ensure type safety
interface ConfigData {
  id: number;
  name: string;
  active: boolean;
  metadata: {
    version: string;
    tags: string[];
  };
}

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  // --- 1. Base Data ---
  // Senior Dev Tip: Use 'readonly' for values that shouldn't change
  readonly presentDate = new Date();

  // Observable for Async Pipe
  readonly time$: Observable<Date> = interval(1000).pipe(
    map(() => new Date())
  );

  price = 20000;
  fruits = ["Apple", "Orange", "Grapes", "Mango", "Kiwi", "Pomegranate"]; // Fixed: camelCase

  decimalNum1 = 8.7589623;
  decimalNum2 = 5.43;
  percentageNum = 0.5432;

  // --- 2. Structured Data ---
  configObject: ConfigData = {
    id: 101,
    name: 'Mid-Term Project',
    active: true,
    metadata: {
      version: '1.0.0',
      tags: ['angular', 'pipes', 'clean-code']
    }
  };

  titleText = "angular pipes are very useful for formatting data";

  // --- 3. Complex Mappings ---

  // KeyValue Pipe Data
  readonly systemConfig = {
    '1. Role': 'Administrator',
    '2. Theme': 'Dark Mode',
    '3. Version': '1.0.5',
    '4. Status': 'Active'
  };

  // I18nPlural Pipe Data
  messages: string[] = ['Hello', 'Welcome', 'Update available'];

  readonly messageMapping: { [k: string]: string } = {
    '=0': 'No new messages.',
    '=1': 'One new message.',
    'other': '# new messages.'
  };

  // I18nSelect Pipe Data
  gender = 'female';

  readonly inviteMap = {
    'male': 'Invite him to the party.',
    'female': 'Invite her to the party.',
    'other': 'Invite them to the party.'
  };
}
