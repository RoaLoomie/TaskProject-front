import { Injectable } from "@angular/core";
import { environment } from "../../environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { User } from "../models/User.model";

@Injectable({
    providedIn:'root'
})
export class UserService{
    private apiUrl = `${environment.apiUrl}/user`

    constructor(private http:HttpClient){}

    getAll():Observable<User[]>{
        return this.http.get<User[]>(`${this.apiUrl}`)
    }

    getById(id:number):Observable<User>{
        return this.http.get<User>(`${this.apiUrl}/${id}`)
    }

    add(user:User): Observable<User>{
        return this.http.post<User>(this.apiUrl, user);
    }
    
}