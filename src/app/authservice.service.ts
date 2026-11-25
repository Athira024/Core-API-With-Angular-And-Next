import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserTab{
  uid:number;
  name:string;
  age:number;
  addr:string;
  email:string;
  photo:string;
  uname:string;
  password:string;
}

const apiUrl='http://localhost:5065/UserManagement/';

@Injectable({
  providedIn: 'root'
})

export class AuthserviceService {

  constructor(private http:HttpClient) { }
//Inser user details
  createUser(user:any,file:File):Observable<any>{
    const url=apiUrl+'inserttab';
    const formData:FormData=new FormData();//fromform
    //properties in the class UserCreateDTO
    formData.append('name',user.name);
    formData.append('age',user.age);
    formData.append('addr',user.addr);
    formData.append('email',user.email);
    formData.append('uname',user.uname);
    formData.append('password',user.password);
    //To append image file
    if(file){
      formData.append('path',file);
    }
    return this.http.post(url,formData);
  }
//Userlogin
login(credentials:any):Observable<any>{
  return this.http.post(apiUrl+'logintab',credentials);
}
//Get profile with id
getProfile(id:any):Observable<any>{
  return this.http.get<UserTab>(apiUrl+'gettabWithId/'+id);
}

}
