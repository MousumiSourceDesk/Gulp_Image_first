


// 1st slider

$(".first-slideshow").slick({

    infinite: true,
    autoplay: false,
    dots: true,
    arrows: true,
    autoplaySpeed: 4000
});


//2nd slider
$(document).ready(function(){
  $('.second-slider-carousel').slick({
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    dots:false,
    responsive: [{
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        // centerMode: true,

      }

    }, {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        dots: true,
        infinite: true,

      }
    },  {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        dots: true,
        infinite: true,
        autoplay: false,
        autoplaySpeed: 2000,
      }
    }]
  });
});
//rating

  // Example rating out of 5
  const rating = 4.5;  
  const maxStars = 5;
  let starsHtml = "";

  for (let i = 1; i <= maxStars; i++) {
    if (i <= Math.floor(rating)) {
      starsHtml += '<i class="bi bi-star-fill text-warning"></i> ';
    } else if (i - rating <= 0.5) {
      starsHtml += '<i class="bi bi-star-half text-warning"></i> ';
    } else {
      starsHtml += '<i class="bi bi-star text-warning"></i> ';
    }
  }

  // Apply to all divs with class starRating
  document.querySelectorAll(".starRating").forEach(el => {
    el.innerHTML = starsHtml;
  });

      // Apply numeric rating
  document.querySelectorAll(".ratingValue").forEach(el => {
    el.innerHTML = rating.toFixed(1);
  });








  // Example rating out of 5 (can be dynamic)
  const rating1 = 3;  

  const maxStars1 = 5;
  let starsHtml1 = "";

  for (let i = 1; i <= maxStars1; i++) {
    if (i <= Math.floor(rating1)) {
      starsHtml1 += '<i class="bi bi-star-fill text-warning"></i> ';
    } else if (i - rating1 <= 0.5) {
      starsHtml1 += '<i class="bi bi-star-half text-warning"></i> ';
    } else {
      starsHtml1 += '<i class="bi bi-star text-warning"></i> ';
    }
  }

  document.getElementById("starRating1").innerHTML = starsHtml1 
  document.getElementById("ratingValue1").innerHTML = rating1.toFixed(1)














//timer
// Set the date we're counting down to
var countDownDate = new Date("nov 25, 2025 15:14:00").getTime();
var timerSale=document.querySelector('.timerSale');
 

// Update the count down every 1 second
var x = setInterval(function() {

  // Get today's date and time
  var now = new Date().getTime();
    
  // Find the distance between now and the count down date
  var distance = countDownDate - now;
  //var distance1=0;


  //for discount in last part
// Get prices from elements
  const offerPriceText = document.getElementById("OfferPrices1").innerText;
  const originalPriceText = document.getElementById("OriginalPrices1").innerText;

  // Convert to numbers (remove "$" and spaces)
  const offerPrice = parseFloat(offerPriceText.replace("$", "").trim());
  const originalPrice = parseFloat(originalPriceText.replace("$", "").trim());

  // Calculate discount percentage
  const discount = ((originalPrice - offerPrice) / originalPrice) * 100;

  // Show result
  document.getElementById("DiscountValue").innerText = 
     discount + "%";


     
    
  // Time calculations for days, hours, minutes and seconds
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
  // Output the result in an element with id="demo"
  document.getElementById("days").innerHTML=days
  document.getElementById("hours").innerHTML=hours+"h"
  document.getElementById("minutes").innerHTML=minutes+"m"
  document.getElementById("seconds").innerHTML=seconds+"s"
    
  // If the count down is over, write some text 
  if (distance <= 0) {
    clearInterval(x);
    timerSale.style.setProperty('display', 'none', 'important');
    //document.getElementById("AddCart").disabled = true;// Add to cart button diable
    document.getElementById("OfferPrices1").innerHTML="200$";
    document.getElementById("expired").innerHTML = "SALE OVER";
    document.getElementById("DiscountValue").style.setProperty('display', 'none', 'important')
    document.getElementById("OriginalPrices1").style.setProperty('display', 'none', 'important');
  }
}, 1000);




  



// Get prices from elements
  const offerPriceText1 = document.getElementById("OfferPrice1").innerText;
  const originalPriceText1 = document.getElementById("OriginalPrice1").innerText;

  // Convert to numbers (remove "$" and spaces)
  const offerPrice1 = parseFloat(offerPriceText1.replace("$", "").trim());
  const originalPrice1 = parseFloat(originalPriceText1.replace("$", "").trim());

  // Calculate discount percentage
  const discount1 = ((originalPrice1 - offerPrice1) / originalPrice1) * 100;

  
  //show result .DiscountValue in class 
   document.querySelectorAll(".DiscountValue").forEach(el => {
    el.innerHTML = discount1 +"%";
  });
