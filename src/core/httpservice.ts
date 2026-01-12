import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { assign } from 'lodash';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class HttpService {
  constructor(private http: HttpClient) {}
  apiBaseUrl= 'http://localhost:8000'

  /**
   * Extract error messages
   *
   * @param fallback
   * @returns {any}
   */
  protected failed(fallback: { error: any; }): any {
    //return throwError(assign(new ApiError(), fallback.error));
  }

  /**
   * Extract data from the response.
   *
   * @param response
   */
  protected mapResponse(response: any): any {
    if (response && typeof response === 'object' && 'data' in response) {
      return response.data;
    }
    return response;
  }

  get(path: string, params?: any, responseType?: any): Observable<any> {
    return this.http
      .get(`${this.apiBaseUrl}${path}`, {
        params: params,
        responseType: responseType
      })
      .pipe(map(this.mapResponse), catchError(this.failed));
  }

  put(path: string, body: Object = {}): Observable<any> {
    return this.http.put(`${this.apiBaseUrl}${path}`, body).pipe(map(this.mapResponse), catchError(this.failed));
  }

  post(path: string, body: Object = {}, options?: any): Observable<any> {
    return this.http
      .post(`${this.apiBaseUrl}${path}`, body, options)
      .pipe(map(this.mapResponse), catchError(this.failed));
  }

  delete(path: any, options?: any): Observable<any> {
    return this.http.delete(`${this.apiBaseUrl}${path}`, options).pipe(catchError(this.failed));
  }
postFormData(path: string, formData: FormData, options?: any): Observable<any> {

  return this.http.post(`${this.apiBaseUrl}${path}`, formData, options).pipe(
    catchError(this.failed)
  );
}

  patch(path: string, body: Object = {}, options?: any): Observable<any> {
    return this.http
      .patch(`${this.apiBaseUrl}${path}`, body, options)
      .pipe(map(this.mapResponse), catchError(this.failed));
  }
}
