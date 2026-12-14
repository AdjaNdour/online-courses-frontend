import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./modules/auth/pages/login.tsx";
import Inscription from "./modules/auth/pages/inscription.tsx";
import AuthLayout from "./modules/auth/components/authLayout.tsx";
import Courses from "./modules/courses/pages/courses.tsx";
import DetailsCourse from "./modules/details/pages/detailsCourse.tsx";
import LessonPage from "./modules/details/pages/lessonPage.tsx";
import Home from "./modules/home/pages/home.tsx";
import AvailableCourses from "./modules/courses/pages/availableCourses.tsx";
import TeacherCourses from "./modules/courses/pages/teacherCourses.tsx";
import LiveSchedule from "./modules/live/pages/liveSchedule.tsx";
import LiveSessionPage from "./modules/live/pages/liveSession.tsx";
import LiveInvitePage from "./modules/live/pages/liveInvite.tsx";
import LivesHub from "./modules/live/pages/livesHub.tsx";
import Dashboard from "./modules/home/pages/dashboard.tsx";

function Router() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/inscription" element={<Inscription />} />
      </Route>
      <Route
        path="/"
        element={
          localStorage.getItem("access_token") ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Home />
          )
        }
      />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/catalogue" element={<AvailableCourses />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/course/:id" element={<DetailsCourse />} />
      <Route
        path="/course/:courseId/lesson/:lessonId"
        element={<LessonPage />}
      />
      <Route
        path="/course/:courseId/live/new"
        element={<LiveSchedule />}
      />
      <Route
        path="/course/:courseId/live/:sessionId"
        element={<LiveSessionPage />}
      />
      <Route path="/live/join/:slug" element={<LiveInvitePage />} />
      <Route path="/lives" element={<LivesHub />} />
      <Route path="/teacher/courses" element={<TeacherCourses />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default Router;
