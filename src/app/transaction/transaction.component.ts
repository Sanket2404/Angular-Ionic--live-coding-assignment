import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../services/transaction-service';
import { IonHeader, IonToolbar, IonTitle, IonContent,IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle,IonCardContent,IonSpinner,IonList,IonItem } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { delay } from 'rxjs/operators';

@Component({
  selector: 'app-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.scss'],
  standalone: true,
  imports:[IonHeader, IonToolbar, IonTitle, IonContent,IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle,IonCardContent,CommonModule,IonSpinner,IonList,IonItem],
})
export class TransactionComponent{
  tasks:any=[];
  isLoading:boolean=false;

  constructor(private service:TransactionService) { }

  ionViewWillEnter() {

    const data = localStorage.getItem('tasks');
  
    if(data){
      this.tasks = JSON.parse(data);
    }
    else{
    this.isLoading=true;
     this.service.getTransaction().pipe(delay(2000)).subscribe((res=>{
        this.tasks = res;
        this.isLoading = false;
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
     }))
    }
  }

}
