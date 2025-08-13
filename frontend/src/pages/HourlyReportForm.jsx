import React, { useContext, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { baseUrl } from "../url/url";
import { contextData } from "../context/MainContext";
import Header from "../components/Header";
let j = new Date().toISOString().split("T")[0];
const todayString = () => j;



function HourlyReportForm() {
  const { empId } = useParams();
  const { myDatas, setMyDatas } = useContext(contextData);
  
  
  const [empDetails,setEmpDetails] = myDatas && myDatas.filter(emp => emp.id === parseInt(empId));

  const teamLeadArray = useMemo(() =>
    myDatas?.filter((e) => e.role === "Team Lead") || [],
    [myDatas]
  );

  const kra_array=["1.1 Training Delivery","1.2 Engagement & Activities","1.3 Learner Performance Ownership","1.4 Personalized Interventions","1.5 Code Proficiency (LeetCode/HackerRank)","1.6 Appreciation for Top Performers","1.7 Learner Portal Participation","1.8 Feedback System","1.9 Internal Audit","2.1 Cross-skilling","2.2 Project Delivery","3.1 Adherence & Collaboration","3.2 Initiative & Responsibility"];
  const blank = () => ({ task: "", range: "", hours: "", notes: "", kraSheet: "" ,employeeId:empId,date:j});
  const [date, setDate] = useState(todayString());
  const [rows, setRows] = useState([blank()]);
  const [loading, setLoading] = useState(false);

  const handleChange = (i, field, value) => {
  const updated = [...rows];
  updated[i][field] = value;
    console.log(rows);

  if (field === "range") {
    const match = value.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/);
    if (match) {
      let start = parseFloat(match[1]);
      let end = parseFloat(match[2]);

      // Handle cases like 12-1 → should be 1 hour, not -11
      if (end <= start) {
        end += 12;
      }

      const duration = end - start;

      // Acceptable duration: 0.5 to 2 hours
      if (duration > 0 && duration <= 2) {
        updated[i]["hours"] = duration;
      } else {
        updated[i]["hours"] = "";
      }
    } else {
      updated[i]["hours"] = "";
    }
  }

  setRows(updated);
};

 

  const addRow = () => setRows([...rows, blank()]);
  const removeRow = (i) => setRows(rows.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!empId) {
      Swal.fire({
        icon: "warning",
        title: "Missing Employee ID",
        text: "Invalid route or empId not passed.",
      });
      return;
    }

    setLoading(true);
    try {
      await axios.post(baseUrl+"/api/reports", rows);

      Swal.fire({
        icon: "success",
        title: "Submitted!",
        text: "Report has been submitted successfully.",
      });
      setRows([blank()]);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "Something went wrong while submitting!",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header/>
      <div className="container mt-4">
        
        <h4 className="mt-5 mb-3">Add Employee Timesheet For <span className="text-info">{empDetails?.name}</span></h4>
        
        <form onSubmit={handleSubmit}>
          {/* <div className="mb-3">
            <label>Date:</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-control"
              required
            />
          </div> */}

          <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Task</th>
              <th>Timing</th>
              <th style={{width:'15%'}}>Hours</th>
              <th>Notes</th>
              <th>KRA For Tasksss</th>
              <th>Action</th>
            </tr>
          </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      value={r.task || ""}
                      placeholder="Enter the task !"
                      onChange={(e) => handleChange(i, "task", e.target.value)}
                      required
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      value={r.range || ""}
                      onChange={(e) => handleChange(i, "range", e.target.value)}
                      placeholder="ex 10 - 11"
                      required
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="form-control bg-white"
                      value={r.hours || ""}
                      step={0.5}
                      max={2}
                      min={0.5}
                      placeholder="Max of 2 Hours"
                      onChange={(e) => handleChange(i, "hours", e.target.value)}
                      required
                      disabled
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      value={r.notes || ""}
                      onChange={(e) => handleChange(i, "notes", e.target.value)}
                      placeholder="Any Other Content"
                    />
                    
                  </td>

                  <td>
                      <select
                          name="kraSheet"
                          id="kraSheet"
                          className="form-select py-1"
                          value={r.kraSheet}
                          onChange={(e) =>handleChange(i, "kraSheet", e.target.value)}
                          required
                        >
                          <option value="" className="form-select py-1 text-light" hidden>Select KRA Goal</option>
                          {kra_array.map((lead,id) => (
                            <option key={id} value={lead}>
                              {lead}
                            </option>
                          ))}
                        </select>
                  </td>
                
                
                  
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => removeRow(i)}
                      disabled={rows.length === 1}
                    >
                      <i className="fa fa-close"></i>
                    </button>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>

          <div className="mb-3">
            <button type="button" className="btn btn-info" onClick={addRow}>
              Add Row
            </button>
            <button
              type="submit"
              className="btn btn-success ms-3"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Report"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default HourlyReportForm;
