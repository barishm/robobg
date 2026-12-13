import styles from './App.module.css'
import Header from 'src/components/Header/Header'
import Footer from 'src/components/Footer/Footer'
import CookieConsent from 'src/components/CookieConsent/CookieConsent'
import ChatWidget from 'src/components/ChatWidget/ChatWidget'
import Home from 'src/app/pages/Home'
import Compare from 'src/app/pages/Compare'
import Robots from 'src/app/pages/Robots'
import Robot from 'src/app/pages/Robot'
import Profile from 'src/app/pages/Profile'
import Login from 'src/app/pages/Login'
import Register from 'src/app/pages/Register';
import Dashboard from 'src/app/pages/Dashboard'
import ProtectedRoutes from 'src/app/ProtectedRoutes';
import { Routes, Route } from "react-router-dom";
import Contact from 'src/app/pages/Contact'
import useAuth from 'src/hooks/useAuth'
import { useState } from 'react'
import Consumables from 'src/app/pages/Consumables'
import Consumable from 'src/app/pages/Consumable'
import Offer from 'src/app/pages/Offer'
import Offers from 'src/app/pages/Offers'
import { PhotoProvider } from 'react-photo-view';
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from 'react-toastify';
import PasswordReset from 'src/app/pages/PasswordReset'
import ForgotPassword from 'src/app/pages/ForgotPassword'
import {
  CreateRobotPage,
  EditRobotPage,
  RobotImagePage,
  CreateConsumablePage,
  EditConsumablePage,
  ConsumableImagesPage,
  CreateComparisonPage,
  EditOfferPage,
} from 'src/app/pages/AdminFormPages'

// Floating chat button, hidden for now. Set to true to show it again.
const SHOW_CHAT_WIDGET = false;

function App() {
  const [dashboardsActiveComponent, setDashboardsActiveComponent] = useState("Robots");
  useAuth();


  return (
    <div className={styles.app}>
      <ToastContainer />
      <PhotoProvider>
        <Header setDashboardsActiveComponent={setDashboardsActiveComponent} />
        <main className={styles.main}>
          <Routes>
            <Route path='/password-reset' element={<PasswordReset />} />
            <Route path='/forgot-password' element={<ForgotPassword />} />
            <Route path='/' element={<Home />} />
            <Route path='/compare' element={<Compare />} />
            <Route path='/robots' element={<Robots />} />
            <Route path='/consumables' element={<Consumables />} />
            <Route path='/robots/:id' element={<Robot />} />
            <Route path='/consumables/:id' element={<Consumable />} />
            <Route path='/offers' element={<Offers />} />
            <Route path='/offers/:id' element={<Offer />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route element={<ProtectedRoutes />}>
              <Route path='/dashboard' element={<Dashboard dashboardsActiveComponent={dashboardsActiveComponent} />} />
              <Route path='/robots/new' element={<CreateRobotPage />} />
              <Route path='/robots/:id/edit' element={<EditRobotPage />} />
              <Route path='/robots/:id/image' element={<RobotImagePage />} />
              <Route path='/consumables/new' element={<CreateConsumablePage />} />
              <Route path='/consumables/:id/edit' element={<EditConsumablePage />} />
              <Route path='/consumables/:id/images' element={<ConsumableImagesPage />} />
              <Route path='/comparisons/new' element={<CreateComparisonPage />} />
              <Route path='/offers/:id/edit' element={<EditOfferPage />} />
            </Route>
          </Routes>
        </main>
        <Footer />
        {SHOW_CHAT_WIDGET && <ChatWidget />}
        <CookieConsent />
      </PhotoProvider>
    </div>
  );
}

export default App;
