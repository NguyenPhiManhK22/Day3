import React, { Component } from 'react';

 class Npmrenderlist extends Component {
  constructor(props){
        super(props);
        this.state = {
            students: [
                { id: 1, name: "Nông Văn Bách", age: 21, gender: "Nam", isActive: true },
                { id: 2, name: "Vũ Việt Anh", age: 21, gender: "Nam", isActive: true },
                { id: 3, name: "Vương Văn Định", age: 21, gender: "Nam", isActive: false },

            ],
        }
    }
    render() {
        return (
            <div>
                <h2> Danh sách sinh viên </h2>
                <hr/>
                <table className='table table-bordered'>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>State</th>
                            
                        </tr>
                    </thead>
                    <tbody>
                        {
                            this.state.students.map((student, index)=>{
                                return (
                                        <tr key={index}>
                                            <td>{student.id}</td>
                                            <td>{student.name}</td>
                                            <td>{student.age}</td>
                                            <td>{student.gender}</td>
                                            <td>{student.isActive?'Hoạt động':'Khóa'}</td>
                                            
                                        </tr>
                                )
                            })
                        }
                        
                    </tbody>
                </table>
            </div>
        );
    }
}
export default Npmrenderlist;