import React from 'react'
import "../Style/popup.scss"
import CloseIcon from '@mui/icons-material/Close';
import { Button } from '@mui/material';

const Popup = (props) => {
  return (props.trigger)? (
     <div className="backdrop">
       <div className="popup">
            <div className="popup-inner">
                <Button id='close' onClick={()=>props.setTrigger(false)}><CloseIcon/></Button>
                {props.children}

                <h1>OUR SERVICES</h1>
                <div className="popupbox">
                    <div className="skewbox1">
                         <div>
                         <h1><a href="#">ACCOUNTING</a></h1>
                         </div> 
                    </div>
                    <div className="skewbox2">
                         <div>
                              <h1><a href="#">DIGITAL</a></h1>
                         </div>
                    </div>
                </div>
            </div>
       </div>
     </div>
  ) : "";
}

export default Popup