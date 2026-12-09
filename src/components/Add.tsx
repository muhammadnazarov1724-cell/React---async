import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import z from 'zod'
import { addUser } from '../store/Redux'

const userSchema = z.object({
  name: z.string().min(3, 'Ваше имя должно быть больше 3 букв'),
  age: z.coerce.number().min(10, 'Вам должен быть больше 10 лет'),
  status: z.string().nonempty()
})

export default function Add({open,setOpen}:any) {

    let dispatch = useDispatch<any>()

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm({
        resolver: zodResolver(userSchema),
        defaultValues: {
            name: '',
            age: '',
            status: ''
        }
    })

    function postUser(data:any) {
        dispatch(addUser({...data, status: data.status === 'true'}));
        reset(),
        setOpen(false)
    }

  return (
    <dialog open={open}>

        <form onSubmit={handleSubmit(postUser)}>

            <div>
                <input placeholder='Name...' {...register('name')} />
                {errors.name && <div style={{ color: 'red', fontSize: '12px' }}>{errors.name.message}</div>}
            </div>

            <div>
                <input placeholder='Age...' {...register('age')} />
                {errors.age && <div style={{ color: 'red', fontSize: '12px' }}>{errors.age.message}</div>}
            </div>

            <div>
            <select {...register('status')}>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
            {errors.status && <div style={{ color: 'red', fontSize: '12px' }}>{errors.status.message}</div>}
          </div>

          <button type='submit'>Add</button>
          <button type='button' onClick={()=> setOpen(false)}>Close</button>

        </form>

    </dialog>
  )
}
