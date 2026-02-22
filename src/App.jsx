import './index.css'
import { HashRouter as Router, Route, Routes } from 'react-router-dom'


import CoursesListPage from '@/pages/CoursesListPage'
import CourseEditPage from '@/pages/CourseEditPage'
import SessionListPage from '@/pages/SessionListPage'
import TeachersListPage from '@/pages/TeachersListPage.jsx'
import TeacherEditPage from '@/pages/TeacherEditPage.jsx'

import ParticipantListPage from '@/pages/ParticipantListPage.jsx'
import ParticipantEditPage from '@/pages/ParticipantEditPage.jsx'

import LocationListPage from '@/pages/LocationListPage.jsx'
import LocationEditPage from '@/pages/LocationEditPage.jsx'

import RegistrationListPage from '@/pages/RegistrationListPage.jsx'
import NotFoundPage from '@/pages/NotFoundPage'

import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'



function App(){
  return (
    <>
    <Router>
      <div className="wrapper">
        <Header />
          <main>              
            <Routes>
              <Route path="/courses" element={<CoursesListPage />} />
              <Route path="/courses/:courseCode/edit" element={<CourseEditPage />} />
              <Route path="/course-sessions" element={<SessionListPage />} />
              <Route path="/teachers" element={<TeachersListPage />} />
              <Route path="/teacher/:email/edit" element={<TeacherEditPage />} />
              <Route path="/participants" element={<ParticipantListPage />} /> 
              <Route path="/participant/:email/edit" element={<ParticipantEditPage />} />
              <Route path="/locations" element={<LocationListPage />} />  
              <Route path="/location/:name/edit" element={<LocationEditPage />} />           
              <Route path="/registrations" element={<RegistrationListPage />} />
              <Route path="/*" element={<NotFoundPage />} />
            </Routes>            
          </main>
          <Footer />
      </div>
    </Router>
      
    </>
  );
}

export default App;