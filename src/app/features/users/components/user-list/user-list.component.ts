import { Component, OnInit } from '@angular/core';
import { User } from '../../../../core/models/User.model';
import { UserService } from '../../../../core/services/user.service';
import { UserCardComponent } from '../user-card/user-card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule, UserCardComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit{
  users:User[] =[];
  loading=false;
  error = '';

  constructor(private userService: UserService){}

  ngOnInit(): void {
      this.fetchUsers();
  }

  fetchUsers(){
    this.loading = true;
    this.userService.getAll().subscribe({
      next:(data) =>{
        console.log("dataaaa", data )
        this.users = data;
        this.loading = false;
      },
      error:()=>{
        this.error = 'Error loading users',
        this.loading = false;
      }
    })
  }
}
