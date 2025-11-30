// src/app/shared/pipes/nested-data.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'nestedData'
})
export class NestedDataPipe implements PipeTransform {

  transform(value: any, path: string): any {
    if (!value || !path) {
      return value;
    }

    // Split the path by dots to handle nested properties
    // e.g., 'department.name' or 'manager.email'
    const keys = path.split('.');
    let result = value;

    for (const key of keys) {
      if (result && typeof result === 'object' && key in result) {
        result = result[key];
      } else {
        return null;
      }
    }

    return result;
  }
}