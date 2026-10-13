import BreadcrumbEvent from "../../common/breadcrumb/BreadcrumbEvent";
import MarqueeOne from "../../common/MarqueeOne";
import ScrollTop from "../../common/ScrollTop";
import FloatingContact from "../../common/FloatingContact";
import FooterTwo from "../../layouts/footers/FooterTwo";
import HeaderOne from "../../layouts/headers/HeaderOne";
import RecentActivities from "../homes/home/RecentActivities";
import HomeVideos from "../homes/home/HomeVideos";

const RecentActivitiesPage = () => {
  return (
    <>
      <HeaderOne />
      <BreadcrumbEvent title="Recent Activities" subtitle="Recent Activities" />
      <RecentActivities />
      <HomeVideos />
      <MarqueeOne />
      <FooterTwo />
      <ScrollTop />
      <FloatingContact />
    </>
  );
};

export default RecentActivitiesPage;
