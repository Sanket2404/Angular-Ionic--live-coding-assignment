import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  
constructor(private http:HttpClient){}

getTransaction(){
  return this.http.get('https://jsonplaceholder.typicode.com/todos');
}

}
