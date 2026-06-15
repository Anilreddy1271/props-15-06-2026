import React, { useState } from 'react'

function I() {
    let [value,usestate]=useState(10)
  return (
    <div>I
        <h3>This is value in I {value}</h3>
    </div>
  )
}

export default I