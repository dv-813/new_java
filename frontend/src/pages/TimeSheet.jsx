import React, { useContext, useEffect, useMemo, useState } from 'react';
import Header from '../components/Header';
import { contextData } from '../context/MainContext';
import Swal from 'sweetalert2';
import axios from 'axios';                // ← add this
import { baseUrl } from '../url/url';    // ← and this
import { Link } from 'react-router-dom';

function TimeSheet() {
  const { myDatas, setMyDatas } = useContext(contextData);

    const teamLeadArray = useMemo(() =>
      myDatas?.filter((e) => e.role === "Team Lead") || [],
      [myDatas]
    );

  // Filter out Team Leads, then sort alphabetically
  const [myArr, setMyArr] = useState([]);

  useEffect(() => {
    if (myDatas) {
      const filtered = myDatas.filter(emp => emp.role !== 'Team Lead');
      setMyArr(filtered);
    }
  }, [myDatas]);

  const sortedEmployees = myArr
    .slice()
    .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

    const [activeLead, setActiveLead] = useState(null);
    const tl_data = (teamLead)=>{
      let myDat = myDatas?.filter(emp => emp.teamLead === teamLead);
      setMyArr(myDat);
      setActiveLead(teamLead);
    }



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
      // hit the backend DELETE /api/employees/{id}
      await axios.delete(`${baseUrl}/api/employees/${id}`);

      // update context state
      setMyDatas(prev => prev.filter(emp => emp.id !== id));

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
      <Header />
      <div className="container mt-4">
      <h3>Time Sheet</h3>   
        {teamLeadArray?teamLeadArray.length > 0 && (
          <div className="d-md-flex mb-3 myTlBox">
          {teamLeadArray.map((e, i) => (
               <div
                className={`d-md-inline border-light d-block p-2 px-3 tlBox ${
                  activeLead === e.name ? "active" : ""
                }`}
                onClick={()=>tl_data(e.name)}
                key={i}
              >
                <span>{e.name}</span>
                </div>
            ))}
          </div>
        ):''}
        <div className="table-responsive">
          <table className="table table-bordered">
          <thead className="bg-dark text-white">
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Employee #</th>
              <th>Mobile</th>
              <th>Time Sheet</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {sortedEmployees?.map((emp, index) => (
              <tr key={emp.id}>
                <td>{index + 1}</td>
                <td>{emp.name}</td>
                <td>#{emp.empId}</td>
                <td>{emp.mobile}</td>

                <td>
                  <Link to={`/add_timesheet/${emp.id}`}>                  
                    <button className='btn btn-sm py-0 small btn-info me-2'>
                      <i className='fa fa-add me-1'></i>Add Time Sheet</button>
                  </Link>

                  <Link to={`/view_timesheet/${emp.id}`}>                  
                    <button className='btn btn-sm py-0 small btn-danger'>
                      <i className='fa fa-eye me-1'></i>View Time Sheet</button>
                  </Link>
                </td>
                <td className='text-center'>
                  <i
                    className="fa fa-trash text-danger"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleDelete(emp.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </>
  );
}

export default TimeSheet;
