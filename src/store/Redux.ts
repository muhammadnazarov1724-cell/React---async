import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { api } from "../utils/api";

interface User {
    id: number,
    name: string,
    age: number,
    status: boolean
}

interface dataState {
    data: User[],
    loading: boolean
}

const initialState: dataState = {
    data: [],
    loading: false,
}


// GET
export let getUsers = createAsyncThunk('data/getUsers', async()=> {
    try {
        const {data} = await axios.get(api)
        return data
    } catch (error) {
        console.log(error);
    }
})


// DELETE
export let deleteUser = createAsyncThunk('data/deleteUser', async(id: any, {dispatch}) => {
    try {
        await axios.delete(`${api}/${id}`)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
    }
})


// POST
export let addUser = createAsyncThunk('data/addUser', async(user, {dispatch}) => {
    try {
        await axios.post(api,user)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
    }
})


// PUT
export let editUser = createAsyncThunk('data/editUser', async(user: any, {dispatch}) => {
    try {
        await axios.put(`${api}/${user.id}`, user)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
    }
})

export const dataSlice = createSlice({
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


export default dataSlice.reducer