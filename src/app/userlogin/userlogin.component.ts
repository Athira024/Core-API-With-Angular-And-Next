import { Component } from '@angular/core';
import { AuthserviceService } from '../authservice.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-userlogin',
  imports: [FormsModule],
  templateUrl: './userlogin.component.html',
  styleUrl: './userlogin.component.css'
})
export class UserloginComponent {
logData={uname:'',password:''};
loginResponse:string='';

constructor(private ser:AuthserviceService,private router:Router){}
ngOnInit():void{}

onLogin(){debugger;
  this.ser.login(this.logData).subscribe({
    next:(response)=>{
      const uid=response?.userId;
      if(uid===undefined){
        //this.loginResponse=response.message;
      }
      else{
        this.router.navigate(['/userprofile',uid]);
      }  
    },
    error:(error)=>{
      this.loginResponse=error;
    }
  });
}
}
