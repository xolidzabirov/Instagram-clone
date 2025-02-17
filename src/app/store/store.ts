import  chatByIdReducer  from '@/entities/chats/reducer/chatByIdSlice'
import  chatsReducer  from '@/entities/chats/reducer/chatsSlice'
import creatReducer from '@/entities/create/reducers/creatSlice'
import { configureStore } from '@reduxjs/toolkit'

import searchReducer from '@/entities/search/reducers/searchSlice'

export const store = configureStore({
  reducer: {
    chats:chatsReducer,
    chatById:chatByIdReducer,
    create: creatReducer,
    search: searchReducer
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch 