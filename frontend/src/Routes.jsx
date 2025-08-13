import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Error from './pages/Error';
import Intern from './pages/Interns/Intern';
import Trainer from './pages/Trainer/Trainer';
import TeamLead from './pages/TL/TeamLead';
import ViewProfile from './components/ViewProfile';
import ScrollTop from './ScrollTop';
import TimeSheet from './pages/TimeSheet';
import HourlyReportForm from './pages/HourlyReportForm';
import ViewHourReport from './pages/ViewHourReport';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Profile from './pages/LoginPages/Profile';
import HomePage from './pages/LoginPages/HomePage';
import MyTimeSheet from './pages/LoginPages/MyTimeSheet';

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollTop/>
      <Routes>
        <Route path="/" element={<Intern />} />
        <Route path="/interns" element={<Intern />} />
        <Route path="/trainers" element={<Trainer />} />
        <Route path="/tl" element={<TeamLead />} />
        <Route path="/viewprofile/:id" element={<ViewProfile />} />
        <Route path="/timesheet" element={<TimeSheet />} />
        <Route path="/add_timesheet/:empId" element={<HourlyReportForm />} />
        <Route path="/view_timesheet/:empId" element={<ViewHourReport />} />
        <Route path="/login" element={<Login/>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/home" element={<HomePage />} />
          <Route path="/dashboard/profile" element={<Profile />} />
          <Route path="/dashboard/timesheet" element={<MyTimeSheet />} />
        </Route>
     
        <Route path="*" element={<Error/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
