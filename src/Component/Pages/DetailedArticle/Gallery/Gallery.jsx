/* eslint-disable no-unused-vars */
import React, { useRef } from 'react'
import './Gallery.css'
function Gallery({details}) {
    const {mainImage , field_gallery} = details
    const mainImgRef= useRef()
    const openImg = ()=>{

    }
    const openImage = (image)=>{
        console.log(image)
        mainImgRef.current.src=image
    }
    return (
        <div className='gallery'>
            {/* <div className="full-img" id="fullImgBox">
                
                <span onClick={closeFullImg()}>X</span>
            </div> */}
            <div className="img-gallery">
                <div className='d-flex flex-column gap-3 order-2 order-lg-1'>
                    <div className='img-circle' style={{backgroundImage: `url(${mainImage})`}} onClick={() => openImage(mainImage)}></div>
                    {field_gallery?.map((image,index) => (
                        <div key={index} className='img-circle' style={{backgroundImage: `url(${image})`}} onClick={() => openImage(image)}></div>
                    ))}
                </div>
                <img ref={mainImgRef} src={mainImage? mainImage : null} className='main-image order-1 order-lg-2' alt="" onClick={openImg()} />
            </div>
        </div>
    )
}

export default Gallery
