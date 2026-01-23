import React from "react";
import { NowbarComponent } from "./Components/NowFooter/NowbarComponent";

const App = () => {
  const usercard = [
    {
      img: "https://thumbs.dreamstime.com/b/heather-grey-t-shirt-isolated-white-background-basic-apparel-suitable-casual-wear-as-clothing-template-design-407315578.jpg",
      title: "Nike Dunk High",
      description:
        "Nike is a global sportswear and athletic lifestyle brand best known for its innovative footwear.",
      price: "$15",
      btn: () => alert("Order Successful!"),
    },
    {
      img: "https://img.sonofatailor.com/images/customizer/product/Black_O_Crew_Regular_NoPocket.jpg",
      title: "Nike Dunk Low",
      description:
        "Nike is a global sportswear and athletic lifestyle brand best known for its innovative footwear.",
      price: "$30",
      btn: () => alert("Order Successful!"),
    },
    {
      img: "https://chriscross.in/cdn/shop/files/ChrisCrossBlackCottonT-Shirt.jpg?v=1740994605&width=2048",
      title: "Nike Dunk Low",
      description:
        "Nike is a global sportswear and athletic lifestyle brand best known for its innovative footwear.",
      price: "$32",
      btn: () => alert("Order Successful!"),
    },
    {
      img: "https://www.inkfactory.pk/wp-content/uploads/2019/08/T-Shirt-Mockup-0016-600x600.jpg",
      title: "Nike Dunk Low",
      description:
        "Nike is a global sportswear and athletic lifestyle brand best known for its innovative footwear.",
      price: "$10",
      btn: () => alert("Order Successful!"),
    },
    {
      img: "https://imgproxy.fourthwall.com/WtUGbBfNLFXCxWhfAMgibJih3NwJpnrN9XWRbB7yX_E/w:720/sm:1/enc/C4_EdjBm5UIjBcc4/XobXGL1eXN-nHvWe/iN3cNpLAv4H8QQJv/H7v_eGuSUNZgXVAq/WI_XFZrg2RU_Dbpw/6fdTEwXryc8bWgms/mcgbNKhVguh9mNNx/jvE6dXl1ya8f2qGB/VhF3T8qzyruGA5L2/JusbFOWTHtSx4wYI/qKwVzy6Qrm7zz3ZR/D001VyjRB79f_NT3/kILZd247tiv6Q_3m/_dck-HeHrCAWoAyO/uEm18GlVGs4",

      title: "Nike Dunk Low",
      description:
        "Nike is a global sportswear and athletic lifestyle brand best known for its innovative footwear.",
      price: "$10",
      btn: () => alert("Order Successful!"),
    },
    {
      img: "https://cdn.sanity.io/images/2ahps9jc/production/9ab53e03d38b4e0fc06a0f00f996ebf66b5a66a7-1024x1024.png?w=3840&q=75&fit=min&auto=format",
      title: "Nike Dunk Low",
      description:
        "Nike is a global sportswear and athletic lifestyle brand best known for its innovative footwear.",
      price: "$10",
      btn: () => alert("Order Successful!"),
    },
    {
      img: "https://printify.com/wp-content/uploads/2024/09/Unisex-Ultra-Cotton-Tee-with-design.jpg",
      title: "Nike Dunk Low",
      description:
        "Nike is a global sportswear and athletic lifestyle brand best known for its innovative footwear.",
      price: "$10",
      btn: () => alert("Order Successful!"),
    },
    {
      img: "https://ae01.alicdn.com/kf/S5989ffa092ce46828b12863000981c90W.jpg",
      title: "Nike Dunk Low",
      description:
        "Nike is a global sportswear and athletic lifestyle brand best known for its innovative footwear.",
      price: "$10",
      btn: () => alert("Order Successful!"),
    },
  ];

  return (
    (<NowbarComponent />),
    (
      // <div className="flex gap-5 flex-wrap justify-center p-5 font-poppin">
      //   {usercard.map((pre) => (
      //     <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg ring-2 ring-red-300 ring-opacity-40 max-w-sm">
      //       <div className="relative">
      //         <img className="w-full" src={pre.img} alt="Product Image" />
      //         <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 m-2 rounded-md text-sm font-medium">
      //           SALE
      //         </div>
      //       </div>
      //       <div className="p-4">
      //         <h3 className="text-lg font-medium mb-2">{pre.title}</h3>
      //         <p className="text-gray-600 text-sm mb-4">{pre.description}</p>
      //         <div className="flex items-center justify-between">
      //           <span className="font-bold text-lg">{pre.price}</span>
      //           <button
      //             onClick={pre.btn}
      //             className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
      //           >
      //             Buy Now
      //           </button>
      //         </div>
      //       </div>
      //     </div>
      //   ))}
      // </div>
      <div>
        <Expofuntion />
      </div>
    )
  );
};

export default App;
