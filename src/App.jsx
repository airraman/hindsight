import { RouterProvider } from 'react-router'
import { AdminStoreProvider } from './context/AdminStoreProvider'
import { router } from './router'

export default function App() {
  return (
    <AdminStoreProvider>
      <RouterProvider router={router} />
    </AdminStoreProvider>
  )
}
