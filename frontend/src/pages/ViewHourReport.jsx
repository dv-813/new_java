import React, { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { baseUrl } from "../url/url";
import { contextData } from "../context/MainContext";
import Header from "../components/Header";



function ViewHourReport() {
  const { empId } = useParams();
  const { myDatas1, myDatas,setMyDatas1} = useContext(contextData);

  const newMyDatas = myDatas1 && myDatas1.filter(emp => emp.employeeId === empId);
  console.log(newMyDatas);
  
  const [empDetails,setEmpDetails] = myDatas && myDatas.filter(emp => emp.id === parseInt(empId));
  console.log(myDatas1);
  const formatDate = (inputDate) => {
    const date = new Date(inputDate);
    return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
  };

   const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This employee will be deleted permanently!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${baseUrl}/api/reports/${id}`);

      // update context state
      setMyDatas1(prev => prev.filter(emp => emp.id !== id));

      await Swal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'Employee has been deleted.',
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error('Delete failed:', error);
      Swal.fire({
        icon: 'error',
        title: 'Delete Failed',
        text: 'Could not delete employee—please try again.',
      });
    }
  };

  return (
    <>
      <Header/>
      <div className="container mt-4">
        
        <div className="row my-3">
            <div className="col-lg-9">
                <h4>Employee Timesheet For <span className="text-danger">{empDetails?.name}</span></h4>
            </div>
            <div className="col-lg-3 text-end">

                <Link to={`/add_timesheet/${empId}`}>                  
                    <button className='btn btn-danger me-2'>
                      <i className='fa fa-add me-1'></i>Add Time Sheet</button>
                </Link>
            </div>
        </div>
        
        {newMyDatas && newMyDatas.length>0 ?<table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>Task</th>
              <th>Timing</th>
              <th style={{width:'15%'}}>Hours</th>
              <th>Notes</th>
              <th>KRA For Task</th>
              <th>Action</th>
            </tr>
          </thead>
            <tbody>
              {newMyDatas.map((e,i)=>{
                return( 
                    <tr key={i}>
                        <td>{i+1}</td>
                        <td>{formatDate(e.date)}</td>
                        <td>{e.task}</td>
                        <td>{e.range}</td>
                        <td>{e.hours} hrs</td>
                        <td>{e.note!==''?'---':''}</td>
                        <td>{e.kraSheet}</td>
                        <td>
                            <i
                                className="fa fa-trash text-danger"
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleDelete(e.id)}
                            />
                        </td>
                    </tr>
                )
              })}

            </tbody>
          </table>
          :
          <div className="row mt-5">
            <div className="col-lg-12 text-center">
              <h1>No Data Found</h1>
            </div>
          </div>
          }
          

        </div>
    </>
  );
}

export default ViewHourReport;
