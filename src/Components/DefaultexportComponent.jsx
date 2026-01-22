// import React from 'react'

const DefaultexportComponent = (pre) => {
  return (
    <div className="grid grid-cols-1 container lg:grid-cols-4 p-4 gap-4">
      <h1>Name:{pre.name}</h1>

      <h1>position:{pre.position}</h1>

      <img src={pre.img} alt="" />
    </div>
  );
};

export default DefaultexportComponent;
