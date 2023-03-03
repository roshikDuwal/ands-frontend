import React from 'react'
import '../Info/info.scss'
import { AiFillFacebook, AiFillInstagram } from "react-icons/ai"
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';

const Info = () => {
  return (
    <>
      <div className="contact">
        <ol>
          <li>   <LocalPhoneIcon /> +977-9840090620</li>
          <li> <MailOutlineIcon /> ands.consult@gmail.com</li>
         
            <div>
         
              <div style={{ animationDelay: "0.3s" }} ><li><a href="https://www.facebook.com/andsconsult" target={"blank"}><AiFillFacebook /> </a></li></div>
              <div style={{ animationDelay: "0.5s" }} > <li><a href="https://www.instagram.com/digital.shoutout/" target={"blank"}><AiFillInstagram /></a></li></div>
            </div>

         

        </ol>
      </div>
    </>
  )
}

export default Info