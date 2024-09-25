import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom'
import LazyImage from '../LazyLoader/LazyImage';
import { useGetCarouselsQuery } from '@/redux/features/addProject/addProjectApi';
import { ConvertToImgLink } from '@/utility/ConvertToLink';
const dynamicData = [
  {
    img: "https://i.ibb.co/RgcmJMX/qHoZ5kzJ.jpg",
    title: "Skyline Heights",
    des: "Luxury high-rise condominiums with breathtaking views."
  },
  {
    img: "https://i.ibb.co/tJ9SGhK/FFpasi-5.jpg",
    title: "Urban Oasis Plaza",
    des: "A commercial complex blending modern design with green spaces."
  },
  {
    img: "https://i.ibb.co/dsvYXQd/Oy5gQQ1d.jpg",
    title: "Steel Symphony Bridge",
    des: "Engineering marvel connecting communities with strength and style."
  },
  {
    img: "https://i.ibb.co/RgcmJMX/qHoZ5kzJ.jpg",
    title: "Skyline Heights",
    des: "Luxury high-rise condominiums with breathtaking views."
  },
  {
    img: "https://i.ibb.co/tJ9SGhK/FFpasi-5.jpg",
    title: "Urban Oasis Plaza",
    des: "A commercial complex blending modern design with green spaces."
  },
  {
    img: "https://i.ibb.co/dsvYXQd/Oy5gQQ1d.jpg",
    title: "Steel Symphony Bridge",
    des: "Engineering marvel connecting communities with strength and style."
  }
];

const Carousel = () => {
  const { data } = useGetCarouselsQuery()
  const [items, setItems] = useState(dynamicData);
  const [thumbnails, setThumbnails] = useState(dynamicData);
  const carouselRef = useRef(null);
  const timeRunning = 600;
  const timeAutoNext = 7000;
  const runTimeOutRef = useRef(null);
  const runNextAutoRef = useRef(null);

  const showSlider = (type) => {
    if (type === 'next') {
      setItems(prevItems => [...prevItems.slice(1), prevItems[0]]);
      setThumbnails(prevThumbnails => [...prevThumbnails.slice(1), prevThumbnails[0]]);
      carouselRef.current.classList.add('next');
    } else {
      setItems(prevItems => [prevItems[prevItems.length - 1], ...prevItems.slice(0, -1)]);
      setThumbnails(prevThumbnails => [prevThumbnails[prevThumbnails.length - 1], ...prevThumbnails.slice(0, -1)]);
      carouselRef.current.classList.add('prev');
    }

    clearTimeout(runTimeOutRef.current);
    runTimeOutRef.current = setTimeout(() => {
      carouselRef.current.classList.remove('next');
      carouselRef.current.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runNextAutoRef.current);
    runNextAutoRef.current = setTimeout(() => {
      document.getElementById('next').click();
    }, timeAutoNext);
  };

  useEffect(() => {
    runNextAutoRef.current = setTimeout(() => {
      document.getElementById('next').click();
    }, timeAutoNext);
    return () => {
      clearTimeout(runNextAutoRef.current);
      clearTimeout(runTimeOutRef.current);
    };
  }, []);
  useEffect(() => {
    if (Array.isArray(data?.data)) {
      setItems([...data?.data, ...dynamicData])
      setThumbnails([...data?.data, ...dynamicData])
    }
  }, [data]);
  return (
    <div className="carousel " ref={carouselRef}>
      <div className="list ">
        {items.map((item, index) => (
          <div className="item" key={index}>
            <img src={ConvertToImgLink(item?.img)} loading='lazy' alt={item?.title} />
            <div className='bg-black h-full top-0 left-0 w-full bg-opacity-70 absolute'>
              <div className="content w-full ">
                <div className="author">Benchmark</div>
                <div className="title">PROJECT</div>
                <div className="topic " title={item?.title}>{item?.title?.length > 20 ? item?.title?.slice(0, 20) + '...' : item?.title}</div>
                <div className="des">{item?.des}</div>
                <div className="buttons">
                  <button><Link to={'/projects'}>SEE MORE</Link></button>
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>
      <div className="thumbnail">
        {thumbnails.map((item, index) => (
          <div className="item" key={index} title={item?.title}>
            <img src={ConvertToImgLink(item?.img)} loading='lazy' alt={item?.title} />
            <div className="content">
              <div className="title" >{item?.title?.length > 20 ? item?.title?.slice(0, 20) + '...' : item?.title}
              </div>
            </div>
          </div>
        ))}


      </div>
      <div className="arrows">
        <button id="prev" onClick={() => showSlider('prev')}>&lt;</button>
        <button id="next" onClick={() => showSlider('next')}>&gt;</button>
      </div>
      <div className="time"></div>
    </div>
  );
};

export default Carousel;
