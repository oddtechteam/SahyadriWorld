import { Outlet } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";

import Wrapper from "./layouts/Wrapper";
import Seo from "./seo/Seo";
// import HomeTwo from "./components/homes/home-2"; 
// import HomeThree from "./components/homes/home-3";
// import HomeFour from "./components/homes/home-4";
// import HomeFive from "./components/homes/home-5";
// import Courses from "./components/courses";
// import CoursesGrid from "./components/courses-grid";
// import CoursesList from "./components/courses-list";
// import CoursesDetails from "./components/courses-details";
// import CoursesDetailsTwo from "./components/courses-details-2";
// import Event from "./components/event";
// import EventDetails from "./components/event-details";
// import ShopGrid from "./components/shop-grid";
// import ShopList from "./components/shop-list";
// import ShopLeftSidebar from "./components/shop-left-sidebar";
// import ShopRightSidebar from "./components/shop-right-sidebar";
// import ShopDetails from "./components/shop-details";
// import ShopCart from "./components/shop-cart";
// import Checkout from "./components/checkout";
// import Instructor from "./components/instructor";
// import InstructorDetails from "./components/instructor-details";
// import Program from "./components/program";
// import ProgramDetails from "./components/program-details";
// import News from "./components/news";
// import NewsDetails from "./components/news-details";
// import Pricing from "./components/pricing";
// import ScholarshipCourseCard from "./components/register/ScholarshipCourseCard";


// Each page is its own chunk; vite-react-ssg pre-renders every static path to HTML.
// The import() must sit directly inside `lazy` so the build can find each page's CSS.
const page = (m: { default: React.ComponentType }) => ({ Component: m.default });

const Layout = () => (
  <Wrapper>
    <Seo />
    <Outlet />
  </Wrapper>
);

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Layout />,
    entry: "src/App.tsx",
    children: [
      { index: true, lazy: () => import("./components/homes/home").then(page) },
      { path: "Enquire-Now", lazy: () => import("./components/admission").then(page) },
      // { path: "/home-2", element: <HomeTwo /> },
      // { path: "/home-3", element: <HomeThree /> },
      // { path: "/home-4", element: <HomeFour /> },
      // { path: "/home-5", element: <HomeFive /> },
      // { path: "/courses", element: <Courses /> },
      // { path: "/courses-grid", element: <CoursesGrid /> },
      // { path: "/courses-list", element: <CoursesList /> },
      // { path: "/courses-details", element: <CoursesDetails /> },
      // { path: "/courses-details-2", element: <CoursesDetailsTwo /> },
      // { path: "/event", element: <Event /> },
      // { path: "/event-details", element: <EventDetails /> },
      // { path: "/shop-grid", element: <ShopGrid /> },
      // { path: "/shop-list", element: <ShopList /> },
      // { path: "/shop-left-sidebar", element: <ShopLeftSidebar /> },
      // { path: "/shop-right-sidebar", element: <ShopRightSidebar /> },
      // { path: "/shop-details", element: <ShopDetails /> },
      // { path: "/shop-cart", element: <ShopCart /> },
      // { path: "/checkout", element: <Checkout /> },
      { path: "about", lazy: () => import("./components/about").then(page) }, 
      // { path: "/instructor", element: <Instructor /> }, 
      // { path: "/instructor-details", element: <InstructorDetails /> }, 
      // { path: "/program", element: <Program /> }, 
      // { path: "/program-details", element: <ProgramDetails /> }, 
      // { path: "/news", element: <News /> }, 
      // { path: "/news-details", element: <NewsDetails /> }, 
      { path: "gallery", lazy: () => import("./components/gallery").then(page) }, 
      { path: "recent-activities", lazy: () => import("./components/recent-activities").then(page) }, 
      // { path: "/pricing", element: <Pricing /> }, 
      { path: "faq", lazy: () => import("./components/faq").then(page) }, 
      { path: "sign-in", lazy: () => import("./components/sign-in").then(page) }, 
      // { path: "register", lazy: () => import("./components/register").then(page) }, 
      { path: "contact", lazy: () => import("./components/contact").then(page) }, 
      { path: "privacy-policy", lazy: () => import("./components/contact/PrivacyPolicy").then(page) },
      { path: "terms-conditions", lazy: () => import("./components/contact/TNC").then(page) },

      // {path:"/ScholarshipCourseCard", element:<ScholarshipCourseCard />},

      { path: "*", lazy: () => import("./components/Error").then(page) },
    ],
  },
];

