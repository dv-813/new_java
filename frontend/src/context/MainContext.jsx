import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { baseUrl } from "../url/url";

export const contextData = createContext();

function MainContext({ children }) {
  const [myDatas, setMyDatas] = useState([]);
  const [myDatas1, setMyDatas1] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${baseUrl}/api/employees/all`);
        setMyDatas(res.data);
      } catch (err) {
        console.error("Failed to fetch employees:", err);
      }
    };
    const fetchData2 = async () => {
      try {
        const res = await axios.get(`${baseUrl}/api/reports/all`);
        setMyDatas1(res.data);
      } catch (err) {
        console.error("Failed to fetch reports:", err);
      }
    };
    fetchData();
    fetchData2();
  }, []);

  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`${baseUrl}/api/employees/${id}`);
      setMyDatas((prev) => prev.filter((emp) => emp.id !== id));
    } catch (err) {
      console.error("Failed to delete employee:", err);
    }
  };

  const deleteReport = async (id) => {
    try {
      await axios.delete(`${baseUrl}/api/reports/${id}`);
      setMyDatas1((prev) => prev.filter((emp) => emp.id !== id));
    } catch (err) {
      console.error("Failed to delete employee:", err);
    }
  };

  return (
    <contextData.Provider value={{ myDatas,myDatas1, setMyDatas,setMyDatas1, deleteEmployee,deleteReport }}>
      {children}
    </contextData.Provider>
  );
}

export default MainContext;
