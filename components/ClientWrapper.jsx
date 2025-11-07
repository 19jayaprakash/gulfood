'use client'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from '@/components/Header'
import Chat from '../components/ChatWidget'

export default function ClientWrapper({ children }) {
  return (
    <>
      <Header />
      <main className="pt-20">
        <ToastContainer />
        <Chat/>
        {children}
      </main>
    </>
  )
}
