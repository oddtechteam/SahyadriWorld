import { ViteReactSSG } from 'vite-react-ssg'

import { routes } from './App.tsx'
// Component stylesheets, loaded globally and ahead of the site styles. Pages are code-split,
// so without this they would load per page and after index.css/style.scss, changing the cascade.
// Order matches the original single-bundle import order.
import 'bootstrap/dist/css/bootstrap.min.css'
import './components/homes/home-2/OurSchools.css'
import 'swiper/css'
import 'swiper/css/pagination'
import './components/homes/home-5/TestimonialHomeFive.css'
import './components/homes/home/ChooseHomeOne.css'
import './components/homes/home/schoolEcoSystem.css'
import './components/homes/home/RecentActivities.css'
import './components/homes/home/HomeVideos.css'
import './components/about/dayBoarding.css'
import 'react-circular-progressbar/dist/styles.css'
import './index.css'
import './style.scss'


export const createRoot = ViteReactSSG({ routes })
