import React from 'react'
import "../FormInput/formInput.scss"


const FormInput = (props) => {
   
  return (
    <>
        <div className="formInput">
            <input type={props.type}  
            autoComplete={props.autoComplete}  
            name={props.name} 
            id={props.id}  
            placeholder={props.placeholder} 
            required 
            />
        </div>
    </>
  )
}

export default FormInput