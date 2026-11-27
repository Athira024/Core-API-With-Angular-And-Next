const apiUrl='http://localhost:5065/UserManagement/'

export interface UserTab
{
    uid:number
    name:string
    age:number
    addr:string
    email:string
    photo:string
    uname:string
    password:string
}
export interface UserCreateData
{
    name:string
    age:number
    addr:string
    email:string
    uname:string
    password:string
}
export interface ApiResponse
{
    message:string
}
export interface LoginCredentials
{
    uname:string
    password:string
}
export interface LoginResponse
{
    userId?:number
    message:string
}

export async function createUser(user:UserCreateData,file:File):Promise<ApiResponse>{
    const url=apiUrl+'inserttab'
    const formData=new FormData()

    formData.append('name',user.name)
    formData.append('age',user.age.toString())
    formData.append('addr',user.addr)
    formData.append('email',user.email)
    formData.append('uname',user.uname)
    formData.append('password',user.password)

    if(file){
        formData.append('path',file)
    }

    //fetch is a built in JavaScript function used to make HTTP requests.
    //Call an API, send data to a backend etc..
    
    //Calling an API whose adddress is stored in the variable url
    const response=await fetch(url,{
        method:'POST',
        body:formData,
    })

    if(!response.ok){
        throw new Error('Failed to create user')
    }
    return response.json()
}


//An HTTP header is extra information that you send along with the request to the server.
//The headers=information written on the envelope(who is sending , what type of content it is,authorization etc.)
//sending data in JSON format
//JSON.stringify() converts it into a JSON string so it can be sent over the network.
//sends user data(credentials(username and password)) to a server using a post request and wait for the response.

export async function login(credentials:LoginCredentials):Promise<LoginResponse>{
    const url=apiUrl+'logintab'
    const response=await fetch(url,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify(credentials),
    })
    if(!response.ok){
        throw new Error('Login Failed')
    }
    return response.json()
}


export async function getProfile(id:string):Promise<UserTab>{
const url=apiUrl+'gettabWithId/'+id
    const response=await fetch(url,{
        method:'GET',
    })
    if(!response.ok){
        throw new Error('Failed to fetch profile')
    }
    return response.json()
}