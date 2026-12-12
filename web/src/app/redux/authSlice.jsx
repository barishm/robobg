import { createSlice } from "@reduxjs/toolkit"

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        username: null, 
        accessToken: null,
        role: null,
        // False until the saved login has been checked on page load
        checked: false,
    },
    reducers: {
        setCredentials: (state,action) => {
            const {user, accessToken,role} = action.payload;
            state.username = user;
            state.accessToken = accessToken;
            state.role = role;
            state.checked = true;
        },
        logOut: (state) => {
            state.username = null
            state.accessToken = null
            state.role = null;
            state.checked = true;
            localStorage.clear();
        }
    }
})

export const { setCredentials, logOut } = authSlice.actions
export default authSlice.reducer