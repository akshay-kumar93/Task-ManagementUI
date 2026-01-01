import { Component } from '@angular/core';
import { TaskItem } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent{
  tasks:TaskItem[]=[];
  newTask:TaskItem={title:'',description:'',dueDate:'',status:'Pending',remarks:''};
  editTask:TaskItem={title:'',status:'Pending'};
  searchText:string='';

  constructor(private srv:TaskService){}
  ngOnInit(){ this.load(); }

  load(){ this.srv.getAll().subscribe(r=>this.tasks=r); }

  add(){
    if(!this.newTask.title.trim()) return;
    this.srv.create(this.newTask).subscribe(()=>{
      this.newTask={title:'',description:'',dueDate:'',status:'Pending',remarks:''};
      this.load();
    });
  }

  setEdit(task:TaskItem){ this.editTask={...task}; }

  saveEdit(){
    if(this.editTask.id)
      this.srv.update(this.editTask.id, this.editTask).subscribe(()=>{
        this.load();
        let closeBtn = document.getElementById('closeModal');
        closeBtn?.click();
      });
  }

  del(id?:number){ if(id) this.srv.delete(id).subscribe(()=>this.load()); }

  search(){ if(!this.searchText) return this.load();
    this.srv.search(this.searchText).subscribe(r=>this.tasks=r);
  }
}
