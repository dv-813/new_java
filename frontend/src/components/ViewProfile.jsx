import React, { useContext } from 'react'
import { contextData } from '../context/MainContext';
import { useParams } from 'react-router-dom';
import Header from './Header';

function ViewProfile() {
  const {myDatas} = useContext(contextData);
  console.log(myDatas);
  
  const {id} = useParams();
  return (
    <>
        <Header/>
        {myDatas.length>0 && myDatas.map((e,i)=>{
            if(e.id===Number(id)){
                return (
                    <div className="container" key={i}>
                        <div className="row">
                            <div className="col-lg-5 col-10 my-4 m-auto border rounded p-4">
                                <div className="row pb-3 d-flex">
                                    <div className="col-md-3 mb-3 text-md-start text-center">
                                        <img src="https://img.freepik.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg?ga=GA1.1.1839984403.1744791854&semt=ais_hybrid&w=740" alt="" width={"100%"} height={'100px'} className='shadow-sm'/>
                                    </div>
                                    <div className="col-md-9 mb-3 text-md-start mt-4 text-center">
                                        <h5>{e.name}</h5>
                                        <h6 className='text-light'>#{e.empId}</h6>
                                    </div>
                                    <div className="bb mb-3"></div>
                                    <div className="col-md-12 text-md-start text-center">
                                        <h5>Contact Info</h5>
                                        <small className='me-3 my-2 d-block text-light'><b>{e.mobile}</b></small>
                                        <h6 className='me-3 my-0 d-block text-light'>
                                        <h5 className='text-dark mb-2'>Joined On </h5>
                                            {new Date(e.date).toLocaleDateString('en-GB', {
                                            day: '2-digit',
                                            month: 'long',
                                            year: 'numeric'
                                        })}
                                        </h6>
                                    
                                    </div>
                                 
                                    {e.role!=='Team Lead' && <>
                                        
                                        <div className="bb mt-3"></div>
                                        <div className="col-md-12 mt-3 mb-0">
                                            
                                            <h5>Team Lead</h5>
                                            <button className='text-white border-0 bg-danger px-3 py-0 btn-sm'>{e.teamLead}</button>
                                        </div>

                                        
                                    </>}
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        })}
    </>
  )
}

export default ViewProfile
