import React from 'react'

export default function Card(props) {
    let options = props.options;
    let price = Object.keys(options || {});

    return (
        <div className='container my-4'>
            <div className="card h-100">
                <img src={props.imgSrc} className="card-img-top" style={{ width: "100%", height: "14rem", objectFit: "cover" }} alt="..." />
                <div className="card-body d-flex flex-column h-100">
                    <h5 className="card-title">{props.foodName}</h5>
                    <p className="card-text flex-grow-1">{props.desc}</p>
                    <div className='container w-100'>
                        <select className='m-2 h-100 bg-success rounded'>
                            {Array.from(Array(6), (e, i) => {
                                return (
                                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                                )
                            })}
                        </select>
                        <select className='m-2 h-100 bg-success rounded'>
                           {price.map((data) => {
                                return <option key={data} value={data}>{data}</option>
                           })}
                        </select>
                        <div className='d-inline h-100'>
                            <strong>Total Price:</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
