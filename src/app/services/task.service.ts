import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TaskItem } from '../models/task.model';
import { environment } from '../../environments/environment';

@Injectable({providedIn:'root'})
export class TaskService{
 constructor(private http:HttpClient){}
 api=environment.apiUrl+'/tasks';
 getAll(){return this.http.get<TaskItem[]>(this.api);}
 create(task:TaskItem){return this.http.post(this.api,task);}
 update(id:number, task:TaskItem){
  return this.http.put<TaskItem>(`${this.api}/${id}`, task);
}

 delete(id:number){return this.http.delete(this.api+'/'+id);}
 search(key:string){return this.http.get<TaskItem[]>(this.api+'/search/'+key);}
}
