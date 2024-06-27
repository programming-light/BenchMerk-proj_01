import React from 'react';
import SectionTItle from '../../component/ComponentTitle/SectionTItle';

const Client = () => {
const data =[
    {
        _id:"odufodiufoief2321",
        name:"ABC",
        img:"http://ashdoaiu.jpeg",
    },
    {_id:"odufodiufoief2322",
        name:"ABC",
        img:"http://ashdoaiu.jpeg",
    },
    {_id:"odufodiufoief2323",
        name:"ABC",
        img:"http://ashdoaiu.jpeg",
    },
    {_id:"odufodiufoief2324",
        name:"ABC",
        img:"http://ashdoaiu.jpeg",
    },
]

    return (
        <div>
            {/* <SectionTItle title={"CLIENTS THAT TRUST US"}/>

    {
data?.map(({_id, name, img})=> <div key={_id} className='flex flex-wrap gap-4'>
    <img src={img}  height={80}/>
    </div>)
    } */}


        </div>
    );
};

export default Client;