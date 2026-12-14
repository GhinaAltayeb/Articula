/* eslint-disable no-unused-vars */
import { useRef, useState, useEffect, useCallback } from 'react';
import NavLinkComp from './NavLinkComp';
import { Link, useNavigate } from 'react-router';

import Nav from 'react-bootstrap/Nav';
import { GoSidebarExpand } from "react-icons/go";
import { LuLayoutDashboard } from "react-icons/lu";
import { MdOutlineArticle } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { RiLogoutCircleLine } from "react-icons/ri";
import { FiSettings } from "react-icons/fi";
import { FiHelpCircle } from "react-icons/fi";

import './Sidbar.css';
import { useUser } from '../../UseConext/UserContext';


function Sidebar({ children }) {
  const navigate = useNavigate()
  const { setUser ,user } = useUser()
  let {rememberMe} = user || {};
  const sidebar = useRef(null)
  const content = useRef(null)
  const toggleSidebarRef = useRef()
  const dashboard = useRef(null)

  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem("sidebarCollapsed")
    return saved ? JSON.parse(saved) : window.innerWidth <= 992
  });

  const toggleSidebar = useCallback(() => {
    // console.log("Toggling sidebar. Current state:", isCollapsed)
    const newState = !isCollapsed
    setIsCollapsed(newState)
    localStorage.setItem("sidebarCollapsed", JSON.stringify(newState))
  }, [isCollapsed])

  // useEffect(() => {
  //   const handleResize = () => {
  //     const shouldCollapse = window.innerWidth <= 992;
  //     if ((shouldCollapse !== isCollapsed) && shouldCollapse) {
  //       toggleSidebar()
  //     }
  //     if (shouldCollapse) {
  //       console.log("should")
  //       setIsCollapsed(true)
  //       toggleSidebarRef.current.disabled = true
  //     }
  //     else {
  //       toggleSidebarRef.current.disabled = false
  //     }
  //   };
  //   handleResize()
  //   window.addEventListener('resize', handleResize);
  //   return () => window.removeEventListener('resize', handleResize);
  // }, [isCollapsed, toggleSidebar]);

  useEffect(() => {
    if (sidebar.current && content.current && dashboard.current) {
      const action = isCollapsed ? 'add' : 'remove';
      console.log(action)
      sidebar.current.classList[action]('collapsed');
      dashboard.current.classList[action]('collapsed');
      content.current.classList[action]('collapsed');
    }
  }, [isCollapsed]);

  const logout = (e) => {
    e.preventDefault()
    if (rememberMe) {
      localStorage.removeItem('username')
      localStorage.removeItem('userID')
      localStorage.removeItem('logout_token')
      localStorage.removeItem('user')
    }
    else {
      sessionStorage.removeItem('username')
      sessionStorage.removeItem('userID')
      sessionStorage.removeItem('logout_token')
      sessionStorage.removeItem('user')
    }
    setUser(null)
    navigate('/login', { replace: true })

  }

  return (
    <div ref={dashboard} className='dashboard'>
      <Nav ref={sidebar} defaultActiveKey="/home" className={`flex-column gap-3 sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        <div className='d-flex justify-content-between align-items-center sidebar-link-logo'>
          <div className="logo d-flex align-items-center gap-3">
            <Nav.Link data-tooltip="Articula" style={{ color: 'black' }} as={Link} to="/">
              <img src="/Articula/images/GraduationCap.png" alt="" />
            </Nav.Link>
            <h4>Articula</h4>
          </div>
          <button ref={toggleSidebarRef} className='border-0 bg-transparent' onClick={toggleSidebar}>
            <GoSidebarExpand
              style={{
                transform: isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease'
              }}
            />
          </button>
        </div>
        <NavLinkComp name={"Dashboard"} path={"/dashboard"} icon={<LuLayoutDashboard />} />
        <NavLinkComp name={"Articles"} path={"/all-articles"} icon={<MdOutlineArticle />} />
        <NavLinkComp name={"Users"} path={"/all-users"} icon={<FiUsers />} />
        <NavLinkComp name={"Settings"} icon={<FiSettings />} path={"/"} />
        <NavLinkComp classNameCus="mt-auto" name={"Help"} icon={<FiHelpCircle />} path={"/"} />
        <NavLinkComp name={"Log out"} logOut={logout} icon={<RiLogoutCircleLine />} />
      </Nav>
      <div ref={content} className={`content ${isCollapsed ? 'collapsed' : ''}`}>
        {children}
      </div>
    </div>
  );
}

export default Sidebar;