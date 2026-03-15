import { Injectable } from '@angular/core';

export const BASE_URL = 'https://stingray-app-wxhhn.ondigitalocean.app';

@Injectable({
  providedIn: 'root',
})
export class Api {
  readonly baseUrl = BASE_URL;
}
