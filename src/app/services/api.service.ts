import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Customer{
  customerId: string;
  fullName: string;
  title: string;
  companyId: string;
  companyName: string | null
}

export interface Company{
  companyName: string,
  companyId: string;
}
@Injectable({
  providedIn: 'root'
})
export class ApiService {
 private readonly baseUrl = 'http://localhost:7168/api';
  constructor(private http: HttpClient) { }
  GetUsers():Observable<Customer[]>{
  return new Observable(subscriber => {
    this.http
      .get<{ [key: string]: Customer }>( this.baseUrl +'/Customer/GetAll')
      .subscribe(dict => {
        subscriber.next(Object.values(dict)); 
        subscriber.complete();
      })
  });
  }
  GetCompany(companyId: string): Observable<Company>{
    //implement a local cache for companies, to reduce redudant calls.

    return  this.http.get<Company>( this.baseUrl +'/company/'+ companyId)
  };
}

