import { Component } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { AuthserviceService } from '../authservice.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-userprofile',
  imports: [CommonModule],
  templateUrl: './userprofile.component.html',
  styleUrl: './userprofile.component.css'
})
export class UserprofileComponent {
profileImage:string='';
userData={uid:0,name:'',age:0,addr:'',email:'',photo:'',uname:'',password:''};

constructor(public rest:AuthserviceService,private route:ActivatedRoute,private router:Router){}

ngOnInit(){
  //Get user Id from Url
  const uId=this.route.snapshot.paramMap.get('id');
  if(uId!==null && uId!==undefined){
    this.rest.getProfile(uId).subscribe({
      next:(uData)=>{
        this.userData=uData;
        this.profileImage=`data:image/jpeg;base64,${this.userData.photo}`;
      },
      error:(err)=>{
        console.error('Error loading profile:',err);
      }
    });
  }
}
}
