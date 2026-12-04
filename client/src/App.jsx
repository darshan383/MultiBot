import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import ChatbotPage from "./pages/ChatbotPage";
function App() {
 

  return (
    <AuthProvider>

   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path='/login' element={<Login/>}/>
    <Route path="/register" element={<Register />} />

     <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

             <Route
              path="/chatbot/:chatbotId"
              element={<ChatbotPage />}
             />

          </Route>

       {/* Default route */}
       <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />


           {/* if any of route isn't match run * path  */}
           <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />
   </Routes>
   </BrowserRouter>
    </AuthProvider>
  )
}

export default App
