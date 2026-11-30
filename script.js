var edit_id=null;

function handleSubmit(event){
    event.preventDefault();
    const user={
        username:event.target.username.value,
        mobile:event.target.mobile.value,
        address:event.target.address.value,
    };
    
    if(edit_id){
        axios.put(`https://6b0a7c80ad1cde812113e734.mockapi.io/api/userDetails/users/${edit_id}`,user)
                .then((res)=>{
                console.log("Edited");
                clearForm();
                displayUser();
                })
                .catch((err)=>{
                console.log("Error");
                });
        edit_id=null;
    }
    else{
        axios
        .post("https://6b0a7c80ad1cde812113e734.mockapi.io/api/userDetails/users",user)
            .then((res)=>{
                console.log(res.data);
                clearForm();
                displayUser();
            })
            .catch((err)=>console.log(err));
    }   
    

}

function displayUser(){
    const count=document.getElementById('count');
    const ul=document.querySelector('ul');
    ul.innerHTML="";
    axios.get("https://6b0a7c80ad1cde812113e734.mockapi.io/api/userDetails/users")
    .then((res)=>{
        const userList=res.data;
        count.innerHTML=userList.length;
        for(let i=0;i<userList.length;i++){
            const li=document.createElement('li');
            li.textContent=userList[i].username+' '+userList[i].mobile+' '+userList[i].address;
            const edit_btn=document.createElement('button');
            edit_btn.textContent='Edit';
            const delete_btn=document.createElement('button');
            delete_btn.textContent='Delete';
            edit_btn.addEventListener('click',()=>{
                edit_id=userList[i].id;
                document.getElementById('username').value=userList[i].username;
                document.getElementById('mobile').value=userList[i].mobile;
                document.getElementById('address').value=userList[i].address;
                
            })
            delete_btn.addEventListener('click',()=>{
                axios.delete(`https://6b0a7c80ad1cde812113e734.mockapi.io/api/userDetails/users/${userList[i].id}`)
                .then((res)=>{
                displayUser();
                })
                .catch((err)=>{
                console.log("Error");
                })
            })
            
            ul.appendChild(li);
            li.appendChild(edit_btn);
            li.appendChild(delete_btn);
        }
    })
    .catch((err)=>{
        console.log("Error");
    })
    
}

window.addEventListener('DOMContentLoaded',()=>{
    displayUser();
});

function clearForm(){
    document.getElementById('username').value="";
    document.getElementById('mobile').value="";
    document.getElementById('address').value="";
}
