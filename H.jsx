import React, { useState } from 'react'
import I from './I'

function H(props) {
    
  return (
    <div>
        <I/>
        
        <h3>This is value in H from D {props.value}</h3>
    </div>
  )
}

export default H