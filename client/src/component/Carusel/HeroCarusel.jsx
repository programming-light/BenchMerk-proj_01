import React, { useEffect, useState, useRef, useCallback, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useGetCarouselsQuery } from '@/redux/features/addProject/addProjectApi';
import { ConvertToImgLink } from '@/utility/ConvertToLink';


import Urban from '@/assets/img/UrbanOasisPlaza.webp';
import SkylineHeights from '@/assets/img/SkylineHeights.webp';
import SteelSymphonyBridge from '@/assets/img/SteelSymphonyBridge.webp';

const dynamicData = [
  {
    img: SkylineHeights,
    title: "Skyline Heights",
    des: "Luxury high-rise condominiums with breathtaking views."
  },
  {
    img: Urban,
    title: "Urban Oasis Plaza",
    des: "A commercial complex blending modern design with green spaces."
  },
  {
    img: SteelSymphonyBridge,
    title: "Steel Symphony Bridge",
    des: "Engineering marvel connecting communities with strength and style."
  },
  {
    img: SkylineHeights,
    title: "Skyline Heights",
    des: "Luxury high-rise condominiums with breathtaking views."
  },
  {
    img: Urban,
    title: "Urban Oasis Plaza",
    des: "A commercial complex blending modern design with green spaces."
  },
  {
    img: SteelSymphonyBridge,
    title: "Steel Symphony Bridge",
    des: "Engineering marvel connecting communities with strength and style."
  },
];

const Carousel = () => {
  const { data } = useGetCarouselsQuery();
  const [items, setItems] = useState(dynamicData);
  const [thumbnails, setThumbnails] = useState(dynamicData);
  const carouselRef = useRef(null);
  const timeRunning = 600;
  const timeAutoNext = 30000;
  const runTimeOutRef = useRef(null);
  const runNextAutoRef = useRef(null);

  const showSlider = useCallback((type) => {
    if (type === 'next') {
      setItems((prevItems) => [...prevItems.slice(1), prevItems[0]]);
      setThumbnails((prevThumbnails) => [...prevThumbnails.slice(1), prevThumbnails[0]]);
      carouselRef.current.classList.add('next');
    } else {
      setItems((prevItems) => [prevItems[prevItems.length - 1], ...prevItems.slice(0, -1)]);
      setThumbnails((prevThumbnails) => [prevThumbnails[prevThumbnails.length - 1], ...prevThumbnails.slice(0, -1)]);
      carouselRef.current.classList.add('prev');
    }

    // Clear previous timeouts and add transitions
    clearTimeout(runTimeOutRef.current);
    runTimeOutRef.current = setTimeout(() => {
      carouselRef.current.classList.remove('next');
      carouselRef.current.classList.remove('prev');
    }, timeRunning);

    // Auto-next slide after the defined time
    clearTimeout(runNextAutoRef.current);
    runNextAutoRef.current = setTimeout(() => {
      document.getElementById('next').click();
    }, timeAutoNext);
  }, [timeRunning, timeAutoNext]);

  useEffect(() => {
    // Start auto-slide when the component mounts
    runNextAutoRef.current = setTimeout(() => {
      document.getElementById('next').click();
    }, timeAutoNext);

    // Clear timeouts on unmount
    return () => {
      clearTimeout(runNextAutoRef.current);
      clearTimeout(runTimeOutRef.current);
    };
  }, [timeAutoNext]);

  useEffect(() => {
    if (Array.isArray(data?.data)) {
      setTimeout(() => {
        setItems([...data?.data, ...dynamicData]);
        setThumbnails([...data?.data, ...dynamicData]);
      }, 20000);
    }
  }, [data]);


  return (
    <div className="carousel" ref={carouselRef}>
      <div className="list">
        {data?.data?.map((item, idx) => < link key={item?.img + '_' + idx} rel="preload" as="image" href={ConvertToImgLink(item?.img) + '.webp'} />)}
        {items.map((item, index) => (
          <div className="item bg-gray-500" key={index + item?.img}>
            <link rel="preload" as="image" href={ConvertToImgLink(item?.img) + '.webp'} />
            <img src={ConvertToImgLink(item?.img)} alt={'benchmark bconsbd - ' + item?.title}
              height={100}
              width={100}
              loading="eager"
              className='bg-cover'
              style={{ filter: 'blur(10px)', transition: 'filter 0.3s ease-out', }}
              onLoad={(e) => e.target.style.filter = 'none'}
            />

            <div className="bg-black h-full top-0 left-0 w-full bg-opacity-70 absolute">
              <div className="content w-full">
                <div className="author">Benchmark</div>
                <div className="title">PROJECT</div>
                <div className="topic" title={item?.title}>
                  {item?.title?.length > 20 ? item?.title?.slice(0, 20) + '...' : item?.title}
                </div>
                <div className="des">{item?.des}</div>
                <div className="buttons">
                  <button><Link rel="preload" to={'/projects'}>SEE MORE</Link></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="thumbnail">
        {thumbnails.map((item, index) => (
          <div className="item bg-gray-400 rounded-2xl border-2 border-white" key={index + item?.img} title={item?.title}>
            <img src={ConvertToImgLink(item?.img)} alt={'benchmark bconsbd - ' + item?.title}
              height={100}
              width={100}
              loading="eager"
              style={{ filter: 'blur(10px)', transition: 'filter 0.3s ease-out', }}
              onLoad={(e) => e.target.style.filter = 'none'}
            />
            <div className="content">
              <div className="title">{item?.title?.length > 20 ? item?.title?.slice(0, 20) + '...' : item?.title}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="arrows">
        <button id="prev" onClick={() => showSlider('prev')}>&lt;</button>
        <button id="next" onClick={() => showSlider('next')}>&gt;</button>
      </div>
    </div>
  );
};

export default Carousel;
