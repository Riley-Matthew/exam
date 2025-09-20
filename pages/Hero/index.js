import React from 'react'
  const bastaButton= () => {
    window.open("https://youtu.be/gfc-t82ZDtY?feature=shared");

  }
const Hero = () => {
  return (
    <div>
      <section class="text-gray-600 body-font">
  <div class="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
    <img class="lg:w-2/6 md:w-3/6 w-5/6 mb-10 object-cover object-center rounded" alt="hero" src="kabayo.jpg">
    </img>
    <div class="text-center lg:w-2/3 w-full">
      <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">this is the landing page right?</h1>
      <p class="mb-8 leading-relaxed">HEROOOOOOOOOOO ON A PLASTIC SWORD FIGHTING LIKE ITS REAL WITH A CARDBOARD HORSEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE </p>
      <div class="flex justify-center">
        <button onClick={bastaButton} class="inline-flex text-white bg-red-500 border-0 py-2 px-6 focus:outline-none hover:bg-red-600 rounded text-lg">BUTTON THAT WILL DO SOMETHING I SWEAR</button>
  
        <button class="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">Button</button>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Hero
