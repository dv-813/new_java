import { useState, useMemo } from 'react';
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import uploadImg from "../images/upload.png";
import nodp from "../images/noUser.jpg";
import { baseUrl } from "../url/url";

const DEFAULT_DATA = {
  profile: null,
  name: '',
  empId: '',       // updated
  role: '',
  mobile: '',
  teamLead: '',    // updated
  date: '',
  userName: '',    // updated
  password: ''
};

const BORDER_COLORS = ["success", "warning", "dark"];

function CardData({ jsonData, heading }) {
console.log(jsonData);

  const [formData, setFormData] = useState({ ...DEFAULT_DATA, role: heading });
  const [previewImage, setPreviewImage] = useState(null);
  const navigate = useNavigate();

  const filteredArray = useMemo(() =>
    [...(jsonData?.filter((e) => e.role === heading) || [])].reverse(),
    [jsonData, heading]
  );

  const teamLeadArray = useMemo(() =>
    jsonData?.filter((e) => e.role === "Team Lead") || [],
    [jsonData]
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({ ...prev, profile: file }));

    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    if (formData.profile) {
      formData.append("profile", formData.profile);
    }

    try {
      const res = await fetch(`${baseUrl}/api/employees/add`, {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        await Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: `${heading} added successfully.`,
          timer: 2000,
          showConfirmButton: true,
        });

        navigate(0);
        setFormData({ ...DEFAULT_DATA, role: heading });
        setPreviewImage(null);

        const modal = bootstrap.Modal.getInstance(document.getElementById('myModal'));
        modal?.hide();
      } else {
        throw new Error('Insert Failed');
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: err.message || 'Something went wrong!',
      });
    }
  };

  const getBorderColor = (employee) => {
    if (employee.role !== 'Team Lead' && employee.teamLead === teamLeadArray[0]?.name) {
      return BORDER_COLORS[0];
    } else if (employee.role !== 'Team Lead' && employee.teamLead === teamLeadArray[1]?.name) {
      return BORDER_COLORS[1];
    } else {
      return employee.teamLead?.length > 0 ? BORDER_COLORS[1] : BORDER_COLORS[2];
    }
  };

  return (
    <>
      <h4 className='text-center my-2'>
        {heading.toUpperCase()} - <span className="text-light"><b>{filteredArray.length}</b></span>
      </h4>

      {heading === "Trainers" && teamLeadArray.length > 0 && (
        <div className="d-md-flex">
          {teamLeadArray.map((e, i) => (
            <div className="d-flex mb-3" key={i}>
              <span className={`bg-${BORDER_COLORS[i]}`} style={{ height: '18px', width: '18px', borderRadius: '19px' }}></span>
              <span className="d-md-inline d-block ms-1 me-3">{e.name}</span>
            </div>
          ))}
        </div>
      )}

      <div className="row mb-3">
        <div className="col-lg-3 ms-auto text-end mt-3 mt-md-0">
          <button className='btn btn-secondary ms-auto w-100' data-bs-toggle='modal' data-bs-target='#myModal'>
            <i className='fa fa-add me-1'></i>Add {heading}
          </button>
        </div>
      </div>

      <div className="row">
        {filteredArray.map((employee, index) => {
          const borderColor = getBorderColor(employee);
          return (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className={`card shadow my-3 border-0 border-start border-5 border-${borderColor}`}>
                <div className="card-body">
                  <div className="row">
                    <div className="col-3">
                      {employee.profile?<img
                        src={employee.profile
                          ? `${baseUrl}/api/employees/uploads/${employee.profile}`
                          : nodp}
                        alt="Profile"
                        width={"100%"}
                        height={"60px"}
                        className={"rounded-pill border border-"+borderColor+" border-2"}
                      />:<div style={{height:'50px',width:'50px',fontSize:'22px'}} className={'btn-'+borderColor+' rounded-pill d-flex justify-content-center align-items-center'}>{employee.name[0]}</div>}
                      
                    </div>
                    <div className="col-8 d-flex flex-column justify-content-center px-0">
                      <h6>{employee.name}</h6>
                      <small className='text-light'>#{employee.empId}</small>
                    </div>
                  </div>
                  <div className="row mt-3">
                    <div className="col-12">
                      <Link
                        to={`/viewprofile/${employee.id}`}
                        className={`btn btn-sm btn-outline-${borderColor} w-100 py-1`}
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Modal */}
      <div className="modal fade" id='myModal'>
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content bg-white">
            <div className="modal-header bg-secondary text-white shadow-sm border-0 py-0">
              <h5 className='mt-2'>Add {heading}</h5>
              <button className="btn-close btn-close-white" data-bs-dismiss='modal' aria-label="Close"></button>
            </div>
            <div className="modal-body p-3">
              <form className='p-3 was-validated' onSubmit={handleSubmit}>
                <div className="row mb-3 text-center">
                  <input type="file" id="profile" name="profile" hidden onChange={handleFileChange} />
                  <label htmlFor="profile" style={{ cursor: 'pointer' }}>
                    <img
                      src={previewImage || uploadImg}
                      alt="Upload Preview"
                      width="130px"
                      height="130px"
                      style={{ border: '1.9px dashed #cdced0', borderRadius: '10px', objectFit: 'cover' }}
                    />
                  </label>
                </div>

                <div className="row g-2">
                  <div className="col-lg-8">
                    <label htmlFor="name" className="form-label">Name:</label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      className="form-control py-1"
                      placeholder="Enter Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <div className="invalid-feedback">*Please fill out this field</div>
                  </div>
                  <div className="col-lg-4">
                    <label htmlFor="empId" className="form-label">Employee ID:</label>
                    <input
                      type="text"
                      name="empId"
                      id="empId"
                      className="form-control py-1"
                      placeholder="Enter Id"
                      value={formData.empId}
                      onChange={handleChange}
                      required
                    />
                    <div className="invalid-feedback">*ID Required</div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="role" className="form-label">Role:</label>
                    <input
                      type="text"
                      name="role"
                      id="role"
                      className="form-control py-1"
                      value={formData.role}
                      onChange={handleChange}
                      readOnly
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="mobile" className="form-label">Mobile:</label>
                    <input
                      type="text"
                      name="mobile"
                      id="mobile"
                      className="form-control py-1"
                      placeholder="Enter Mobile Number"
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                  </div>

                  {heading !== 'Team Lead' && (
                    <div className="col-12">
                      <label htmlFor="teamLead" className="form-label">Team Lead:</label>
                      <select
                        name="teamLead"
                        id="teamLead"
                        className="form-select py-1"
                        value={formData.teamLead}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Team Lead</option>
                        {teamLeadArray.map((lead) => (
                          <option key={lead.id} value={lead.name}>
                            {lead.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="col-6">
                    <label htmlFor="userName" className="form-label">Username:</label>
                    <input
                      type="text"
                      name="userName"
                      id="userName"
                      className="form-control py-1"
                      placeholder="Enter username"
                      value={formData.userName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-6">
                    <label htmlFor="password" className="form-label">Password:</label>
                    <input
                      type="password"
                      name="password"
                      id="password"
                      className="form-control py-1"
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="date" className="form-label">Date Of Joining:</label>
                    <input
                      type="date"
                      name="date"
                      id="date"
                      className="form-control py-1"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 mt-4">
                    <button type="submit" className="btn btn-secondary w-100">
                      <i className="fa fa-add me-1"></i> Add {heading}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CardData;
