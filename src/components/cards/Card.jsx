import React from 'react'

const Card = ({name, email, btnName}) => {
  return (
    <div className='card-container'>
        <div className='card-content'>
            <card> 
                <h3>{name}</h3>
                <p>{email}</p>
            </card>

        </div>

        <div className='button-name'>
            <button className='button'>{btnName}</button>
        </div>

    </div>
   
  )
}

export default Card