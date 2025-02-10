"use client"

import React from 'react'

const ButtonFollow = ({text, style, click}: {text: string, style: string, click: () => void}) => {
  return <button onClick={click} className={style}>{text}</button>
}

export default ButtonFollow
