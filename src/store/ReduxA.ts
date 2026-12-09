import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import { apiTodos } from "../utils/api"

interface User {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority?: string
  dueDate?: string
  images?: { id: number; url: string }[]
}

interface dataStateA {
    data: User[],
    loading: boolean
}

const initialState: dataStateA = {
    data: [],
    loading: false,
}


// GET
export const getUsers = createAsyncThunk("data/getUsers", async () => {
  try {
    const { data } = await axios.get(apiTodos)
    return data
  } catch (error) {
    console.log(error)
  }
})


// DELETE
export const deleteUser = createAsyncThunk('data/deleteUser', async(id, {dispatch}) => {
    try {
        await axios.delete(`${apiTodos}/${id}`)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
    }
})

// POST
export let addUser = createAsyncThunk('data/addUser', async(user, {dispatch}) => {
    try {
        await axios.post(apiTodos,user)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
    }
})


export const dataSliceTodos = createSlice({
    name: 'data',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getUsers.pending, (state) => {
            state.loading = true
        })
        .addCase(getUsers.fulfilled, (state, action) => {
            state.data = action.payload.data
            state.loading = false
        })
        .addCase(getUsers.rejected, (state,action) => {
            state.loading = false
        })
    }
})


export default dataSliceTodos.reducer