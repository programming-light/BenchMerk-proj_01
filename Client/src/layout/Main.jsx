import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../component/Header/Header'
import Footer from '../component/Footer/Footer'
import AOS from 'aos';
import 'aos/dist/aos.css';

import CustomModal from '@/component/modal/CustomModal';
import { useDispatch } from 'react-redux';
import { openModal } from '@/redux/features/tabsAndModal/modalSlice';
import { decryptDataFromStore } from '@/utility/encryptAnDycript';
import { setCredentials, setLoading } from '@/redux/features/auth/authSlice';
const Main = () => {
  const dispatch = useDispatch()
  AOS.init({
    // Global settings:
    disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
    startEvent: 'DOMContentLoaded', // name of the event dispatched on the document, that AOS should initialize on
    initClassName: 'aos-init', // class applied after initialization
    animatedClassName: 'aos-animate', // class applied on animation
    useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
    disableMutationObserver: false, // disables automatic mutations' detections (advanced)
    debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
    throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)


    // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
    offset: 120, // offset (in px) from the original trigger point
    delay: 0, // values from 0 to 3000, with step 50ms
    duration: 400, // values from 0 to 3000, with step 50ms
    easing: 'ease', // default easing for AOS animations
    once: false, // whether animation should happen only once - while scrolling down
    mirror: false, // whether elements should animate out while scrolling past them
    anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation

  });

  React.useEffect(() => {
    // dispatch(openModal('developmentModal'))
    const user = decryptDataFromStore('user')
    const token = decryptDataFromStore('acToken')
    if (user) {
      dispatch(setCredentials({ token, user }))
      dispatch(setLoading(false))
    } else {
      dispatch(setLoading(false))
    }

  }, [])

  return (
    <div className='aos textSelect'>

      <Header />
      <div className="min-h-[calc(100vh-80px)] aos" >

        {/* <div className='absolute'> <CustomModal id="developmentModal" title='This Site is Under Development' description={'If you encounter any inconvenience, please accept our apologies!'} />
        </div> */}
        <Outlet />
      </div>

      <Footer />
    </div>
  )
}

export default Main