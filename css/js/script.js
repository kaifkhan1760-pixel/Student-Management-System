const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit", function(event){

        event.preventDefault();

        alert("Thank you! Your message has been sent successfully.");

        contactForm.reset();

    });

}

// Contact Form

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you! Your message has been sent successfully.");

        contactForm.reset();

    });

}
function counter(id, end, speed){
    let count = 0;
    const element = document.getElementById(id);

    const interval = setInterval(() => {
        count += Math.ceil(end / 100);

        if(count >= end){
            count = end;
            clearInterval(interval);
        }

        element.innerHTML = id === "placementCount" ? count + "%" : count + "+";
    }, speed);
}

counter("studentsCount",500,20);
counter("coursesCount",20,80);
counter("facultyCount",30,60);
counter("placementCount",95,30);