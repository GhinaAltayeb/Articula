/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { Routes, Route, NavLink } from "react-router";
import Sidebar from './Component/Sidebar/Sidebar';
import Home from './Component/Pages/Home/Home';
import Login from './Component/Pages/Login/Login'
import AboutUs from './Component/Pages/About/AboutUs';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ContactUs from './Component/Pages/Contact/ContactUs';
import Jobs from './Component/Pages/Jobs/Jobs';
import FAQ from './Component/Pages/FAQ/FAQ';
import SignUp from './Component/Pages/SignUp/SignUp';
import Error from './Component/Pages/Error/Error';
import LoggedIn from './Component/Pages/LoggedIn/LoggedIn';
import MyAccount from './Component/Pages/MyAccount/MyAccount';
import MyArticles from './Component/Pages/MyArticles/MyArticles';
import ArticlesTable from './Component/Pages/MyArticles/ArticlesTable ';
import Dashboard from './Component/Pages/Dashboard/Dashboard';
import AllArticles from './Component/Pages/Dashboard/AllArticles/AllArticles';
import AllUsers from './Component/Pages/Dashboard/AllUsers/AllUsers';
import DetailedArticle from './Component/Pages/DetailedArticle/DetailedArticle';

import { UserProvider } from './UseConext/UserContext';
const App = () => {
  return (
    <>
    <UserProvider>
      <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<SignUp/>} />
          <Route path="/about-us" element={<AboutUs/>} />
          <Route path="/contact-us" element={<ContactUs/>} />
          <Route path="/jobs" element={<Jobs/>} />
          <Route path="/faq" element={<FAQ/>} />
          <Route path="/error" element={<Error/>} />
          <Route path="/loggedIn" element={<LoggedIn/>} />
          <Route path="/my-account" element={<MyAccount/>} />
          <Route path="/my-articles" element={<MyArticles/>} />
          <Route path="/detailed-article" element={<DetailedArticle/>} />
          <Route path="/test" element={<ArticlesTable/>} />
          <Route path="/all-articles" element={<AllArticles/>} />
          <Route path="/all-users" element={<AllUsers/>} />
      </Routes>
    </UserProvider>
    </>
  )
}

export default App