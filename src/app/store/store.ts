import  chatsReducer  from '@/entities/chats/reducer/chatsSlice'
import creatReducer from '@/entities/create/reducers/creatSlice'
import searchReducer from '@/entities/search/reducers/searchSlice'
import { configureStore } from '@reduxjs/toolkit'


export const store = configureStore({
  reducer: {
    chats:chatsReducer,
    create: creatReducer,
    search: searchReducer
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch 