import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../store/store'
import { deleteUser, getUsers } from '../store/ReduxA'
import AddDialog from './AddDialog'

export default function About() {

  let {data, loading} = useSelector((store:RootState) => store.dataTodos)
  const dispatch = useDispatch<AppDispatch>()

  let [open, setOpen] = useState(false)

  useEffect(() => {
  dispatch(getUsers())
}, [])

  return (
    <>
    <button onClick={()=> setOpen(true)}>Add User</button>
    <div style={{display: 'flex', padding: '25px', flexWrap: 'wrap', gap: '30px', justifyContent: 'center'}}>
      {loading ? 'Loading......' : data.map((user) => {
        return <div key={user.id} style={{width: '250px', border: '1px solid white', padding: '25px', borderRadius: '20px'}}>
          {user.images?.map((el) => {
          return <img key={el.id} src={el.url} style={{width: '100px', height: '100px'}} />
          })}
          <h2>{user.name}</h2>
          <h3>{user.description}</h3>
          <p>{user.dueDate}</p>
          <p>{user.priority}</p>
          <p>{user.isCompleted ? 'Active' : 'Inactive'}</p>
          <button onClick={()=> dispatch(deleteUser(user.id))}>Delete</button>
        </div>
      })}
    </div>

     <AddDialog open={open} setOpen={setOpen}/>

    </>
  )
}
