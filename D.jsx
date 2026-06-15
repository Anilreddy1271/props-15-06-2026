import React,{ useState } from 'react'

import G from './G'
import H from './H'

function D() {
  let [a,seta]=useState(100)
  return (
    <div>
        D
        <G value={a}/>
        <H value={a}/>
    </div>
  )
}

export default D