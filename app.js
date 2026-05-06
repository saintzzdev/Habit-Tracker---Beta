// Seleccionar los elementos que se van a necesitar.

const inputHabit = document.getElementById('input-habit');
const addBtn = document.getElementById('add-btn');
const habitList = document.getElementById('habit-list');

addBtn.addEventListener('click', addHabit);

function addHabit(){
    const habitName = inputHabit.value.trim();

    if(!habitName){
        return alert('ENTER AN HABIT.');
    } 

    const createLi = document.createElement('li');
    createLi.classList.add('habit');
    createLi.innerHTML = `
        <p>${habitName}</p>
        <button class="delete-btn">Delete</button>
    `;

    habitList.appendChild(createLi);
    inputHabit.value = '';

    habitList.addEventListener('click', function(e){
        if(e.target.classList.contains('delete-btn')){
            e.target.closest('li').remove();
        };
    });
}