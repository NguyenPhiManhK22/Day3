import React, { Component } from 'react';
import NpmFuncComp from './Component/NpmFuncComp';
import NpmClassComp from './Component/NpmClassComp';
import NpmListStudent from './Component/NpmListStudent';
import NpmRenderLists from './Component/NpmRenderLists';


 class NpmApp extends Component {
    constructor(props){
    super(props);
    this.state = {
            students: [
                { id: 1, name: "Phan Văn Hòa", age: 21, gender: "Nam", isActive: true },
                { id: 2, name: "Nguyễn Quang Nam", age: 21, gender: "Nam", isActive: true },
                { id: 3, name: "Lê Thanh Quan", age: 21, gender: "Nam", isActive: false },
                { id: 4, name: "Cao Thành Đạt", age: 21, gender: "Nam", isActive: true },
                { id: 5, name: "Trần Đăng Dương", age: 21, gender: "Nam", isActive: false }
            ],
        }
  }

  render() {
    return (
      <div className='container border'>
        <h1>Nguyễn Phi Mạnh</h1>
        <h2> Ôn tập: Component / Props / state / Render List key </h2>


        <hr/>
        <NpmFuncComp fullName="Mạnh Phi" address="FitNTU" email="nguyenphimanhhx@gmail.com"></NpmFuncComp>

        <hr/>
        <NpmClassComp name="Phi Mạnh" age="21" phone = "0972422110" email="nguyenphimanhhx@gmaill.com"></NpmClassComp>

        <hr/>
        <NpmRenderLists />
        <hr/>
        <NpmListStudent students = {this.state.students} />
      </div>
    )
  }
}


export default NpmApp;