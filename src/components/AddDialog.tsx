import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import z from 'zod'
import { addUser } from '../store/ReduxA'

const todoSchema = z.object({
  name: z.string().min(3, 'Название должно быть больше 3 букв'),
  description: z.string().min(3, 'Описание должно быть больше 3 букв'),
  isCompleted: z.string().nonempty(),
  priority: z.string().nonempty(),
  dueDate: z.string().nonempty('Выберите дату'),
  images: z.any().optional(),
  userId: z.coerce.number().min(1, 'Выберите пользователя'),
})

export default function AddDialog({ open, setOpen }: any) {
  let dispatch = useDispatch<any>()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      name: '',
      description: '',
      isCompleted: 'false',
      priority: 'medium',
      dueDate: '',
    },
  })

  function postUser(data: any) {
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('description', data.description)
    formData.append('isCompleted', String(data.isCompleted === 'true'))
    formData.append('priority', data.priority)
    formData.append('dueDate', data.dueDate)
    formData.append('userId', String(data.userId))
    if (data.images?.[0]) {
      formData.append('images', data.images[0])
    }

    dispatch(addUser(formData))
    reset()
    setOpen(false)
  }

  return (
    <dialog open={open}>
      <form onSubmit={handleSubmit(postUser)}>
        <div>
          <input placeholder='Name...' {...register('name')} />
          {errors.name && <div style={{ color: 'red', fontSize: '12px' }}>{String(errors.name.message)}</div>}
        </div>

        <div>
          <input placeholder='Description...' {...register('description')} />
          {errors.description && <div style={{ color: 'red', fontSize: '12px' }}>{String(errors.description.message)}</div>}
        </div>

        <div>
          <select {...register('isCompleted')}>
            <option value='true'>Completed</option>
            <option value='false'>Pending</option>
          </select>
        </div>

        <div>
          <select {...register('priority')}>
            <option value='low'>Low</option>
            <option value='medium'>Medium</option>
            <option value='high'>High</option>
          </select>
        </div>

        <div>
          <input type='date' {...register('dueDate')} />
          {errors.dueDate && <div style={{ color: 'red', fontSize: '12px' }}>{String(errors.dueDate.message)}</div>}
        </div>

        <div>
          <input type='file' accept='image/*' {...register('images')} />
        </div>
        
        <input type='number' placeholder='User ID...' {...register('userId')} />

        <button type='submit'>Add</button>
        <button type='button' onClick={() => setOpen(false)}>Close</button>
      </form>
    </dialog>
  )
}