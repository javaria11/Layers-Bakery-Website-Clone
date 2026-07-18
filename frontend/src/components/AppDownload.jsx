import React from 'react'

const AppDownload = () => {
  const getImageUrl = (name) => {
    return new URL(`../assets/${name}`, import.meta.url).href
  }

  return (
    <>
      {/* Desktop Version */}
      <section className="relative w-full min-h-[550px] overflow-hidden bg-[#FFFAEED1] hidden md:block">
        {/* Top Wave SVG */}
        <div className="absolute top-0 left-0 w-full">
          <svg xmlns="http://www.w3.org/2000/svg" height="100%" viewBox="0 0 283.5 27.8" preserveAspectRatio="xMidYMax slice">
            <path className="elementor-shape-fill" fill="#eae0c8" d="M0 0v1.4c.6.7 1.1 1.4 1.4 2 2 3.8 2.2 6.6 1.8 10.8-.3 3.3-2.4 9.4 0 12.3 1.7 2 3.7 1.4 4.6-.9 1.4-3.8-.7-8.2-.6-12 .1-3.7 3.2-5.5 6.9-4.9 4 .6 4.8 4 4.9 7.4.1 1.8-1.1 7 0 8.5.6.8 1.6 1.2 2.4.5 1.4-1.1.1-5.4.1-6.9.1-3.7.3-8.6 4.1-10.5 5-2.5 6.2 1.6 5.4 5.6-.4 1.7-1 9.2 2.9 6.3 1.5-1.1.7-3.5.5-4.9-.4-2.4-.4-4.3 1-6.5.9-1.4 2.4-3.1 4.2-3 2.4.1 2.7 2.2 4 3.7 1.5 1.8 1.8 2.2 3 .1 1.1-1.9 1.2-2.8 3.6-3.3 1.3-.3 4.8-1.4 5.9-.5 1.5 1.1.6 2.8.4 4.3-.2 1.1-.6 4 1.8 3.4 1.7-.4-.3-4.1.6-5.6 1.3-2.2 5.8-1.4 7 .5 1.3 2.1.5 5.8.1 8.1s-1.2 5-.6 7.4c1.3 5.1 4.4.9 4.3-2.4-.1-4.4-2-8.8-.5-13 .9-2.4 4.6-6.6 7.7-4.5 2.7 1.8.5 7.8.2 10.3-.2 1.7-.8 4.6.2 6.2.9 1.4 2 1.5 2.6-.3.5-1.5-.9-4.5-1-6.1-.2-1.7-.4-3.7.2-5.4 1.8-5.6 3.5 2.4 6.3.6 1.4-.9 4.3-9.4 6.1-3.1.6 2.2-1.3 7.8.7 8.9 4.2 2.3 1.5-7.1 2.2-8 3.1-4 4.7 3.8 6.1 4.1 3.1.7 2.8-7.9 8.1-4.5 1.7 1.1 2.9 3.3 3.2 5.2.4 2.2-1 4.5-.6 6.6 1 4.3 4.4 1.5 4.4-1.7 0-2.7-3-8.3 1.4-9.1 4.4-.9 7.3 3.5 7.8 6.9.3 2-1.5 10.9 1.3 11.3 4.1.6-3.2-15.7 4.8-15.8 4.7-.1 2.8 4.1 3.9 6.6 1 2.4 2.1 1 2.3-.8.3-1.9-.9-3.2 1.3-4.3 5.9-2.9 5.9 5.4 5.5 8.5-.3 2-1.7 8.4 2 8.1 6.9-.5-2.8-16.9 4.8-18.7 4.7-1.2 6.1 3.6 6.3 7.1.1 1.7-1.2 8.1.6 9.1 3.5 2 1.9-7 2-8.4.2-4 1.2-9.6 6.4-9.8 4.7-.2 3.2 4.6 2.7 7.5-.4 2.2 1.3 8.6 3.8 4.4 1.1-1.9-.3-4.1-.3-6 0-1.7.4-3.2 1.3-4.6 1-1.6 2.9-3.5 5.1-2.9 2.5.6 2.3 4.1 4.1 4.9 1.9.8 1.6-.9 2.3-2.1 1.2-2.1 2.1-2.1 4.4-2.4 1.4-.2 3.6-1.5 4.9-.5 2.3 1.7-.7 4.4.1 6.5.6 1.5 2.1 1.7 2.8.3.7-1.4-1.1-3.4-.3-4.8 1.4-2.5 6.2-1.2 7.2 1 2.3 4.8-3.3 12-.2 16.3 3 4.1 3.9-2.8 3.8-4.8-.4-4.3-2.1-8.9 0-13.1 1.3-2.5 5.9-5.7 7.9-2.4 2 3.2-1.3 9.8-.8 13.4.5 4.4 3.5 3.3 2.7-.8-.4-1.9-2.4-10 .6-11.1 3.7-1.4 2.8 7.2 6.5.4 2.2-4.1 4.9-3.1 5.2 1.2.1 1.5-.6 3.1-.4 4.6.2 1.9 1.8 3.7 3.3 1.3 1-1.6-2.6-10.4 2.9-7.3 2.6 1.5 1.6 6.5 4.8 2.7 1.3-1.5 1.7-3.6 4-3.7 2.2-.1 4 2.3 4.8 4.1 1.3 2.9-1.5 8.4.9 10.3 4.2 3.3 3-5.5 2.7-6.9-.6-3.9 1-7.2 5.5-5 4.1 2.1 4.3 7.7 4.1 11.6 0 .8-.6 9.5 2.5 5.2 1.2-1.7-.1-7.7.1-9.6.3-2.9 1.2-5.5 4.3-6.2 4.5-1 7.7 1.5 7.4 5.8-.2 3.5-1.8 7.7-.5 11.1 1 2.7 3.6 2.8 5 .2 1.6-3.1 0-8.3-.4-11.6-.4-4.2-.2-7 1.8-10.8 0 0-.1.1-.1.2-.2.4-.3.7-.4.8v.1c-.1.2-.1.2 0 0v-.1l.4-.8c0-.1.1-.1.1-.2.2-.4.5-.8.8-1.2V0H0zM282.7 3.4z"></path>
          </svg>
        </div>

        <div className="relative flex justify-center px-6 pt-16">
          <div className="max-w-3xl w-full flex flex-col md:flex-row items-center justify-between shadow-lg p-10 bg-[#FFFAEE]">
            <div className="md:w-1/2 space-y-6">
              <h3 className="text-gray-600 uppercase text-sm">Download App For</h3>
              <h1 className="text-3xl font-serif">
                <span className="text-[#b09c6d]">iOS and</span> <span className="text-black">Android</span>
              </h1>
              <p className="text-gray-600">
                Download our new app to place orders instantly on the go! 
                Also stay updated with our latest offers & promotions!
              </p>
              
              <div className="flex space-x-4">
                <a href="https://apps.apple.com/app/layers-bakeshop/id1613423494" target="_blank" rel="noopener noreferrer">
                  <img src={getImageUrl('iOS.png')} alt="Download on App Store" className="h-12 cursor-pointer hover:scale-105 transition-transform" />
                </a>
                <a href="https://play.google.com/store/apps/details?id=pk.layers.twa" target="_blank" rel="noopener noreferrer">
                  <img src={getImageUrl('Google-Play.png')} alt="Google Play Store" className="h-12 cursor-pointer hover:scale-105 transition-transform" />
                </a>
              </div>

              <p className="text-lg font-serif text-[#B09C6D]">
                Free Delivery <span className="text-gray-800">On App Orders</span>
              </p>
            </div>
            
            <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
              <img src={getImageUrl('bike.png')} alt="Delivery Bike" className="w-64 md:w-80" />
            </div>
          </div>
        </div>

        {/* Bottom Wave SVG */}
        <div className="absolute bottom-0 left-0 w-full h-[100px] z-10 transform -scale-y-100">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-full">
            <path className="elementor-shape-fill" opacity="0.33" fill="#eae0c8" d="M473,67.3c-203.9,88.3-263.1-34-320.3,0C66,119.1,0,59.7,0,59.7V0h1000v59.7 c0,0-62.1,26.1-94.9,29.3c-32.8,3.3-62.8-12.3-75.8-22.1C806,49.6,745.3,8.7,694.9,4.7S492.4,59,473,67.3z"></path>
            <path className="elementor-shape-fill" opacity="0.66" fill="#eae0c8" d="M734,67.3c-45.5,0-77.2-23.2-129.1-39.1c-28.6-8.7-150.3-10.1-254,39.1 s-91.7-34.4-149.2,0C115.7,118.3,0,39.8,0,39.8V0h1000v36.5c0,0-28.2-18.5-92.1-18.5C810.2,18.1,775.7,67.3,734,67.3z"></path>
            <path className="elementor-shape-fill" fill="#eae0c8" d="M766.1,28.9c-200-57.5-266,65.5-395.1,19.5C242,1.8,242,5.4,184.8,20.6C128,35.8,132.3,44.9,89.9,52.5C28.6,63.7,0,0,0,0 h1000c0,0-9.9,40.9-83.6,48.1S829.6,47,766.1,28.9z"></path>
          </svg>
        </div>
      </section>

      {/* Mobile Version */}
      <div className="block md:hidden text-center space-y-6 py-8 px-4">
        <div>
          <p className="text-xs tracking-wide text-gray-500 uppercase">
            Download Our New App To Stay Updated On Latest Promotions
          </p>
          <h2 className="text-xl font-medium mt-1">
            <span className="text-[#c4a77d] italic">iOS</span> and 
            <span className="font-serif"> Android</span>
          </h2>
        </div>

        <div className="flex flex-col items-center space-y-4">
          <a href="https://apps.apple.com/app/layers-bakeshop/id1613423494" target="_blank" rel="noopener noreferrer">
            <img src={getImageUrl('iOS.png')} alt="Download on App Store" className="h-12 cursor-pointer" />
          </a>
          <a href="https://play.google.com/store/apps/details?id=pk.layers.twa" target="_blank" rel="noopener noreferrer">
            <img src={getImageUrl('Google-Play.png')} alt="Google Play Store" className="h-12 cursor-pointer" />
          </a>
        </div>
      </div>
    </>
  )
}

export default AppDownload