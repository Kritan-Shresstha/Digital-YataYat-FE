import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../app/auth/login/LoginPage";
import NotFound from "../components/ui/NotFound";
import DashboardPage from "../app/dashboard/DashboardPage";
import AuthGuard from "../guard/AuthGuard";
import AdminLayout from "../components/layout/admin/AdminLayout";
import UnauthorizedPage from "../app/unauthorized/UnauthorizedPage";
import OperatorPage from "../app/operators/OperatorPage";
import TripPage from "../app/trips/TripPage";
import BookingPage from "../app/bookings/BookingPage";
import Layout from "../components/layout/user/Layout";
import LandingPage from "../app/home/LandingPage";
import TripListPage from "../app/home/TripListPage";
import TripDetailPage from "../app/home/TripDetailPage";
import MyBookingsPage from "../app/home/MyBookingsPage";
import TicketPage from "../app/home/TicketPage";
import ContactPage from "../app/home/ContactPage";
import RegisterPage from "../app/auth/register/RegisterPage";
import UnverifiedPage from "../app/auth/unverified/UnverifiedPage";
import VerifyEmailPage from "../app/auth/verify-email/VerifyEmailPage";
import ForgotPasswordPage from "../app/auth/forgot-password/ForgotPasswordPage";
import ResetPasswordPage from "../app/auth/reset-password/ResetPasswordPage";
import EsewaSuccessPage from "../app/payment/EsewaSuccessPage";



const Router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />
    },
    {
        path: '/unverified',
        element: <UnverifiedPage />
    },
    {
        path: '/verify-email',
        element: <VerifyEmailPage />
    },
    {
        path: '/forgot-password',
        element: <ForgotPasswordPage />
    },
    {
        path: '/reset-password',
        element: <ResetPasswordPage />
    },
    {
        path: '/register',
        element: <RegisterPage />
    },
    {
        element: <AuthGuard allowedRoles={['ADMIN']} />,
        children: [{
            path: '/dashboard',
            element: <AdminLayout />,
            children: [
                {
                    index: true,
                    element: <DashboardPage />,
                },
                {
                    path: 'trips',
                    element: <TripPage />,
                },
                {
                    path: 'operators',
                    element: <OperatorPage />
                },
                {
                    path: 'bookings',
                    element: <BookingPage />
                }
            ]
        }]

    },
    {
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <LandingPage />,
            },
            {
                path: '/trips',
                element: <TripListPage />,
            },
            {
                path: '/trips/:id',
                element: <TripDetailPage />,
            },
            {
                path: '/contact',
                element: <ContactPage />,
            }
        ]
    },
    {
        // pages that need a logged in passenger
        element: <AuthGuard allowedRoles={['USER', 'ADMIN']} />,
        children: [{
            element: <Layout />,
            children: [

                {
                    path: '/payment/esewa/success',
                    element: <EsewaSuccessPage />,
                },

                {
                    path: '/my-bookings',
                    element: <MyBookingsPage />,
                },
                {
                    path: '/bookings/:id',
                    element: <TicketPage />,
                }
            ]
        }]
    },
    {
        path: '/unauthorized',
        element: <UnauthorizedPage />
    },
    {
        path: '*',
        element: <NotFound />
    }
])




export default Router
