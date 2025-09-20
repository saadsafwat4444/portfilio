 

"use strict";
let lisa=document.querySelectorAll('.nav ul li a');

lisa.forEach((lia)=>{
    lia.addEventListener('click',(e)=>{
        lisa.forEach((lia)=>{
lia.classList.remove('active');
        })
        e.target.classList.add('active');

    })
})

let ourSkills=document.querySelector('.skills');

window.onscroll = function () {

  // Skills Offset Top
  let skillsOffsetTop = ourSkills.offsetTop;

  // Skills Outer Height
  let skillsOuterHeight = ourSkills.offsetHeight;

  // Window Height
  let windowHeight = this.innerHeight;

  // Window ScrollTop
  let windowScrollTop = this.pageYOffset;

  if (windowScrollTop > (skillsOffsetTop+ skillsOuterHeight - windowHeight)-700) {

    let allSkills = document.querySelectorAll(".skill-box .skill-progress span");

    allSkills.forEach(skill => {

      skill.style.width = skill.dataset.progress;

    });

  }

};

 (function(){
  emailjs.init("Mkqe_nlu4yAVRGh3I"); 
})();

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  emailjs.sendForm('service_56vczab', 'template_80xprqq', this)
    .then(function(response) {
      alert("✅ Message sent successfully!");
    }, function(error) {
      alert("❌ Failed to send message: " + error.text);
    });
});

 