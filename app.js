const express = require('express')
const server= express()
server.use(express.json());


let students=[]
server.get('/students',(request,response)=>{
    response.send(students)

})
server.delete('/student/delete/:usn',(request,response)=>{
    students=students.filter((student)=>{
        student.usn != request.params.usn
    })
})
server.post('/student/add',(request,response)=>{
   const {usn,name,age,phone}=request.body;
   students.push({
    usn,name,age,phone
   });
   response.send('student added successfully')
})
server.post('/login',(request,response)=>{
    const email=request.body.email;
    const password = request.body.password;
    if(email=="chetanbaliga@gmail.com" && password=='pass123'){
        response.send('login successful')
    }
    else{
        response.send('login failed')
    }

})
server.get('/',(request,response)=>{
    response.send('chetan baliga'+'4SF23IS033'+'chetanbaliga@gmail.com'+'ISE'+'skills')
})
server.listen(4001,()=>{
    console.log('server started')
});