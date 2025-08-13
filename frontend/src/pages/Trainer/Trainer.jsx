import React, { useContext } from 'react'
import Header from '../../components/Header'
import { contextData } from '../../context/MainContext';
import CardData from '../../components/CardData';

function Trainer() {
  const {myDatas} = useContext(contextData);


  return (
    <>
      <Header/>
      <div className="container">
        <div className="row">
            <CardData jsonData={myDatas} heading='Trainers'/>
        </div>
      </div>
      
    </>
  )
}

export default Trainer
