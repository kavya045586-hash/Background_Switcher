const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');

//since many buttons apply for each
buttons.forEach(function(button) {
    button.addEventListener('click', function(e) {
        console.log(e.target);

        if (e.target.id == 'sky') {
            body.style.background = 'deepskyblue';
        }
        if (e.target.id == 'coral') {
            body.style.background = 'coral';
        }
        if (e.target.id == 'mint') {
            body.style.background = 'mediumspringgreen';  //name of color given is identified by css 
        }
        if (e.target.id == 'sunset') {
            body.style.background = 'gold';
        }
    });
});
