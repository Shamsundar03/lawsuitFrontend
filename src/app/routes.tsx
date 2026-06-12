import { createBrowserRouter } from "react-router-dom";

import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Cases } from "./components/Cases";
import { About } from "./components/About";
import { ActiveLawsuits } from "./components/ActiveLawsuits";
import { LawsuitDetail } from "./components/lawsuits/LawsuitDetail";
import { Contact } from "./components/Contact";
import { NotFound } from "./components/NotFound";

import AdminLogin from "../admin/AdminLogin";
import AdminLayout from "../admin/AdminLayout";
import Dashboard from "../admin/Dashboard";
import AdminCases from "../admin/AdminCases";
import ContactRequests from "../admin/contactRequest";

import ProtectedRoute from "../admin/ProtectedRoute";
import ForgotPassword from "../admin/ForgotPassword";
import VerifyOtp from "../admin/VerifyOtp";
import ResetPassword from "../admin/ResetPassword";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "cases", Component: Cases },
      { path: "active-lawsuits", Component: ActiveLawsuits },
      {
        path: "active-lawsuits/:lawsuitId",
        Component: LawsuitDetail,
      },
      { path: "contact", Component: Contact },
    ],
  },

  {
    path: "/login",
    Component: AdminLogin,
  },

  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        Component: Dashboard,
      },
      {
        path: "cases",
        Component: AdminCases,
      },
      {
        path: "contact-requests",
        Component: ContactRequests,
      },
    ],
  },

  {
    path: "*",
    Component: NotFound,
  },
  {
  path: "/forgot-password",
  Component: ForgotPassword,
},
{
  path: "/verify-otp",
  Component: VerifyOtp,
},

{
  path: "/reset-password",
  Component: ResetPassword,
},
]);