// Testimonial Auto Slider
const testimonials = [
  {
    text: "I recently ordered the Golden Radiance Hoops from Kilangi, and I’m absolutely in love!",
    author: "Harshad Mehta",
  },
  {
    text: "The craftsmanship is stunning and the shine is just perfect.",
    author: "Aditi Sharma",
  },
  {
    text: "Elegant, lightweight, and beautifully designed jewellery.",
    author: "Rohan Patel",
  },
];

let index = 0;
const testimonialEl = document.getElementById("testimonial");

setInterval(() => {
  index = (index + 1) % testimonials.length;
  testimonialEl.innerHTML = `
    <p>“${testimonials[index].text}”</p>
    <strong>~ ${testimonials[index].author}</strong>
  `;
}, 4000);
