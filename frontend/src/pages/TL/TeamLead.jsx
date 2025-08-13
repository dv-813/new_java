import React, { useContext } from 'react'
import Header from '../../components/Header'
import { contextData } from '../../context/MainContext';
import CardData from '../../components/CardData';

function TeamLead() {
  const {myDatas} = useContext(contextData);


  return (
    <>
      <Header/>
      <div className="container">
        <div className="row">
            <CardData jsonData={myDatas} heading="Team Lead"/>
        </div>
      </div>
      
    </>
  )
}

export default TeamLead
