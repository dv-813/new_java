import React, { useState } from 'react';
import axios from 'axios';
import { baseUrl } from '../url/url';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const navigate = useNavigate();
  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(`${baseUrl}/api/login`, {
      username,
      password,
      role
    });

    const userData = response.data; // ✅ This is what you want to store

      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Login Successful!',
        showConfirmButton: false,
        timer: 1900,
        customClass: {
          icon: 'custom-icon-color'
        },
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
        }
      });

      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user_details', JSON.stringify(userData));

      // Redirect after toast disappears
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: error.response?.data?.message || 'Server error',
      showConfirmButton: true,
      confirmButtonColor: '#F08080'
    });
  }
};

  return (
    <div className="container-fluid mt-5">
      <div className="container mt-5">
        <form onSubmit={handleLogin}>
          <div className="row">
            <div className="col-lg-5 m-auto shadow p-5">
              <h3 className='text-warning'>Login</h3>
              <div className="mb-2">
                <input type="text" className='form-control' placeholder='Enter Username'
                  value={username} onChange={(e) => setUsername(e.target.value)} required/>
              </div>
              <div className="mb-3">
                <input type="password" className='form-control' placeholder='Enter Password'
                  value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div className='mb-3'>
                <select className='form-select' value={role} onChange={(e) => setRole(e.target.value)} required>
                  <option value="">Login Us</option>
                  <option value="Trainers">Trainers</option>
                  <option value="Team Lead">Team Lead</option>
                  <option value="Intern">Intern</option>
                </select>
              </div>
              <div className="mb-3">
                <input type="submit" className='btn btn-warning w-100 m-auto' />
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
