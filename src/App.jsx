import React from 'react'
import './App.css'
import { useState } from 'react'
import { v4 as uuid } from 'uuid';

const App = () => {

  let [users,setUsers] = useState([]);

  const [button, setButton] = useState("add")

  let [userInfo,setUserInfo] = useState({
     id: uuid(),
    name:"",
    age:"",
    email:"",
    password:"",
  })

  let  handleChange = (e) =>{
      const { name,value } = e.target;
      setUserInfo((currentInfo)=>{
        return {
          ...currentInfo, 
          [name]:value,
        }

      })

  }

  let addData = ()=>{
    // e.preventDefault();
    setUsers((currentUsers )=>[...currentUsers,userInfo]);

    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      password: "",
    })

  }

  let deleteBtn = (id) => {
    setUsers((currentUsers) =>{
      return currentUsers.filter((user) =>{
        return user.id !== id;
      })
    })

  }

let startEditing = (user) =>{
  setUserInfo(user);
  setButton("edit")

}

let cancelEditing =  () =>{
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      password: "",
    })
setButton("add")
}


let updateData = ( updatedInfo ) => {
  setUsers((currentUsers) => {
    return currentUsers.map((user)=>{
      if (user.id === updatedInfo){
        return updateData
      }
      return user
    })

  } )


}


  return (
    <main>
         <div className="MainContainer">
          <h2>USER MANAGEMENT SYSTEM</h2>
          <div className='formContainer' >
             
                <input className='name' 
                value={userInfo.name}
                name='name' 
                onChange={handleChange}
                type="text" placeholder='Enter a Name'/><br/>
              
                <input  className='age'  
                value={userInfo.age} name='age'
                onChange={handleChange}
                type="number" placeholder='Enter a Age'/><br/>
                
                <input  className='email' 
                value={userInfo.email} name='email'
                onChange={handleChange}
                type="email" placeholder='Enter a Email'/><br/>
               
                <input className=' password'  
                value={userInfo.password} name='password'
                onChange={handleChange}
                type="password " placeholder='Enter a Password'/><br/> 
               
              
              {
                button === "add" ? ( <button onClick={addData} >Add</button>) :
                (
                  <div>
                     <button onClick={addData} >Update</button>
                      <button onClick={cancelEditing} >Cancel</button>
                  </div>
                )

              }

          </div>
        

        </div>

        <div className='tableContainer'>  
            <table>
              <thead>
                  <tr>
                    <th>NAME</th>
                    <th>AGE</th>
                    <th>EMAIL</th>
                    <th>PASSWORD</th>
                    <th className="actions" >ACTIONS</th>
                  </tr>
              </thead>
                   <tbody>
                    {users.map((user,index) =>{
                      return <tr key={index} >
                        <td>{user.name} </td>
                        <td>{user.age}</td>
                        <td>{user.email}</td>
                        <td>{user.password}</td>

                        <td> <button onClick={()=> startEditing(user)  } >EDIT</button></td>

                        <td><button onClick={()=>deleteBtn(user.id)} >DELETE</button></td>

                      </tr>

                    } )}
                  </tbody>
            </table>


        </div>

    </main>
   


    
  )
}

export default App