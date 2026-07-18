import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from './shared/components/ProtectedRoute'
import PublicRoute from "./shared/components/PublicRoute";

import { AuthProvider } from './context/AuthContext'
import { FormProvider } from "./context/FormContext";

import DynamicFormPage from "./features/dynamic-form/pages/DynamicFormPage";
import SignIn from "./features/auth/pages/SignIn";
import SignUp from "./features/auth/pages/SignUp";

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FormProvider>
          <Routes>
            {/* Redirect */}
              <Route path="/" element={<Navigate to="/dynamic-form" replace />} />
                        
            {/* Dynamic Form */}
              <Route path="/dynamic-form" element={<ProtectedRoute><DynamicFormPage /></ProtectedRoute>} />

            {/* Authentication */}
              <Route path="/signin" element={<PublicRoute><SignIn /></PublicRoute>} />

              <Route path="/signup" element={<PublicRoute><SignUp /></PublicRoute>} />

            {/* 404 */}
              <Route path="*" element={<h2 className="text-center mt-5">404 | Page Not Found</h2>} />

          </Routes>
        </FormProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
