import type { VideoHTMLAttributes } from "react";
import { useInView } from "react-intersection-observer";

// <video> that only sets its src once it is close to the viewport,
// so off-screen videos don't download anything on page load.
const LazyVideo = ({ src, ...props }: VideoHTMLAttributes<HTMLVideoElement>) => {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "300px" });
  return <video ref={ref} src={inView ? src : undefined} {...props} />;
};

export default LazyVideo;
