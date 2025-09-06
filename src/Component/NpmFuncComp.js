import React from 'react'

export default function NpmFuncComp(props) {
  return (
    <div>
        <h2>Demo Function Compoent</h2>
        <div>
            <h3>Nội dung đọc từ prop </h3>
            <p> Welcome to, {props.fullName} </p>
            <p> Địa chỉ: {props.address}</p>
        </div>
    </div>
  )
}

