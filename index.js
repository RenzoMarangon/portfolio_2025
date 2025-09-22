const form = document.getElementById('form-control');

form.addEventListener('submit',(e)=>{
  e.preventDefault();

    const el = document.getElementById('liveToast');
    const toast = bootstrap.Toast.getOrCreateInstance(el);
    toast.show();
    form.reset();

})

//Popovers bootstrap
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach(el => {
    new bootstrap.Popover(el)
  })
})

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active")); // saco todos
      link.classList.add("active"); // pongo el actual
    });
  });
});



//Toast

const toast = document.getElementById('formToastBtn')

toast.addEventListener('click', () => {

});

