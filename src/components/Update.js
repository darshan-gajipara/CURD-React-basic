import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

function Update() {
  // const[data,setData] = useState([])
  const[values,setValues] = useState({
    name:'',
    email:'',
    phone:''
  })
  const { id } = useParams();
  const { updateData } = useContext(UserContext)


  useEffect(() => {
    axios.get('http://localhost:3001/users/' + id)
      .then(res => setValues(res.data))
      .catch(err => console.log(err))
  }, [id])

  const handleSubmit = (e) => {
    e.preventDefault()
    updateData(id,values)
  }

  return (
    <div className='d-flex w-100 vh-100 justify-content-center align-items-center bg-light'>
      <div className='w-50 border bg-white shadow px-5 pt-3 pb-5 rounded'>
        <h1> Edit a User</h1>
        <form onSubmit={handleSubmit}>
          <div className='mb-2'>
            <label htmlFor="name">Name: </ label>
            <input type="text" name='name' className=' form-control' placeholder='Enter Name'
            value={values.name} 
            onChange={e => setValues({...values,name:e.target.value})}/>
          </div>
          <div className='mb-2'>
            <label htmlFor="email">Email: </ label>
            <input type="email" name='name' className=' form-control' placeholder='Enter Email' 
            value={values.email}
            onChange={e => setValues({...values,email:e.target.value})}/>
          </div>
          <div className='mb-3'>
            <label htmlFor="phone">Phone: </ label>
            <input type="text" name='name' className=' form-control' placeholder='Enter Phone'
            value={values.phone}
            onChange={e => setValues({...values,phone:e.target.value})} />
          </div>
          <button className='btn btn-success'>Update</button>
          <Link to={"/"} className='btn btn-primary  ms-3'>Back</Link>
        </form>
      </div>
    </div>
  )
}

export default Update
