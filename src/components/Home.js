import React, { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { UserContext } from '../context/UserContext'

function Home() {
  // const [data, setData] = useState([])
  const { userData,deleteData } = useContext(UserContext)
  useEffect(() => {
    console.log(userData)
    // getAllData();
  }, [userData])

  // const getAllData = () => {
  //   axios.get('http://localhost:3001/users')
  //   .then(res => setData(res.data))
  //   .catch(err => console.log(err))
  // }

  const handleDelete = (id) => {
    const confirm = window.confirm("Are You sure you want to delete this data ?")
    if(confirm){
      deleteData(id);
    }
  }

  return (
    <div className='d-flex flex-column justify-content-center align-items-center bg-light vh-100' >
      <h1>List Of Users</h1> 
      <div className='w-75 rounded bg-white border shadow p-4'>
        <div className='d-flex justify-content-end'>
          <Link to={"/create"} className='btn btn-sm btn-info'>Add +</Link>
        </div>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
          {userData && userData.length > 0 ? (
              userData.map((user, index) => (
                <tr key={index}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    <Link to={`/read/${user.id}`} className='btn btn-sm btn-success me-2'>View</Link>
                    <Link to={`/update/${user.id}`} className='btn btn-sm btn-primary me-2'>Edit</Link>
                    <button onClick={() => handleDelete(user.id)} className='btn btn-sm btn-danger'>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default Home
