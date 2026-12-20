
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import UserProvider from './contextUser/contextUser.jsx'




const queryClient = new QueryClient()
createRoot(document.getElementById('root')).render(
  <UserProvider>
     <QueryClientProvider client={queryClient}>
 <ReactQueryDevtools initialIsOpen={false} />
  

    <App />
   </QueryClientProvider>
  </UserProvider>
)
