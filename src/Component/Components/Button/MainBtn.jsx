import React from 'react'
import Button from 'react-bootstrap/Button';
import { NavLink } from 'react-router';
export function MainBtn(props) {
  return (
    <div>
        <Button onClick={props.onClick} type={props.type} style={props.styleCus} disabled={props.disabled} className={`${props.classname} ${props.image ? 'd-flex align-items-center gap-4' : ""} ${props.icon ? 'd-flex align-items-center gap-3' : ""} `} size="md">
          {props.icon} {props.title} {props.image ?  <img src={props.image} alt="" /> :""}
        </Button>
    </div>
  )
}
export function MainLink(props) {
  return (
    <>
        <NavLink to={props.path} style={props.styleCus} className={` ${props.image ? 'd-inline-flex align-items-center gap-4' : "" , props.icon ? "d-inline-flex align-items-center gap-2" :""} ${props.classname} `} size="md">
          {props.title} <img src={props.image} alt="" /> {props.icon}
        </NavLink>
    </>
  )
}

