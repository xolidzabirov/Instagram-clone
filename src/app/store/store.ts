import  chatByIdReducer  from '@/entities/chats/reducer/chatByIdSlice'
import  chatsReducer  from '@/entities/chats/reducer/chatsSlice'
import { configureStore } from '@reduxjs/toolkit'

export const store = configureStore({
  reducer: {
    chats:chatsReducer,
    chatById:chatByIdReducer
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch