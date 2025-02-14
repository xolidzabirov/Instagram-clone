import { configureStore } from '@reduxjs/toolkit'
import Slicewithlogin from "../../features/slicewithlogin/slicewithlogin"
export const store = configureStore({
  reducer: {
    slicewithlogin: Slicewithlogin
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch