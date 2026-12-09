import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../store/store'
import { deleteUser, getUsers } from '../store/Redux'
import Add from './Add'
import Edit from './Edit'

export default function Home() {
    
    const {data, loading} = useSelector((store: RootState) => store.dataList)
    let dispatch = useDispatch<AppDispatch>()
    
    let [open, setOpen] = useState(false)
    let [editOpen, setEditOpen] = useState<any>(false)

    useEffect(() => {
        dispatch(getUsers())
    },[])

  return (
    <>
    <button onClick={()=> setOpen(true)}>Add User</button>
    <div>
        {loading ? 'Loading..........' : data?.map((user) => {
                return <div key={user.id}>
                    <h2>{user.name}</h2>
                    <h3>{user.age}</h3>
                    <p>{user.status ? 'Active' : 'Inactive'}</p>
                    <button onClick={()=> dispatch(deleteUser(user.id))}>Delete</button>
                    <button onClick={()=> setEditOpen(user)}>Edit</button>
                </div>
            })
        }
    </div>

    <Add open={open} setOpen={setOpen}/>
    <Edit open={editOpen} setOpen={setEditOpen} user={editOpen}/>

    </>
  )
}
