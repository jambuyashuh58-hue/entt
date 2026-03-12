import React, { useEffect } from 'react'
import Dashboard from './entrepreneur-challenge.jsx'
import { storage } from './storage.js'

export default function App(){
  useEffect(()=>{ window.storage = storage; },[])
  return <Dashboard />
}
