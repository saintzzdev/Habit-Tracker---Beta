// config elements.

const inputHabit = document.getElementById('input-habit');
const addBtn = document.getElementById('add-btn');
const habitList = document.getElementById('habit-list');
const date = document.querySelector('#date');
const habitCount = document.querySelector('#habit-count');
const colorPicker = document.querySelector('#input-color');



addBtn.addEventListener('click', addHabit);


//Date config.
const today = new Date();
const todayFormat = today.toLocaleDateString('en-US', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
});

const dateSplit = todayFormat.split(',');
console.log(dateSplit);

date.textContent = `${dateSplit[0]} ${dateSplit[1]}, ${dateSplit[2]}`;



// Progress counter congfig

function updateProgress(){
    const total = document.querySelectorAll('.habit').length;
     const done = document.querySelectorAll('.habit.completed').length;

    if (done < 3 && total < 3) {
        habitCount.style.color = '#EF4444';        
    } else if (done >= 3 && done < total) {
        habitCount.style.color = '#F97316';        
    } else if (done === total && total > 0) {
        habitCount.style.color = '#17c707';
    }

    habitCount.textContent = `${done} / ${total}`;

}



// add Habit function
function addHabit(){
    const habitName = inputHabit.value.trim();
    const color = colorPicker.value; // color value from input


    if(!habitName){
        return alert('ENTER AN HABIT.');
    } 

    const createLi = document.createElement('li');
    createLi.classList.add('habit');
    createLi.style.borderLeft = `4px solid ${color}`;

    createLi.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
    stroke-linecap="round" stroke-linejoin="round" 
    class="lucide lucide-circle-check-icon lucide-circle-check"><circle 
    cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
    </svg>
        <p>${habitName}</p>
        <button class="ti ti-edit"></button>
        <button class="ti ti-trash"></button>
    `;

    habitList.appendChild(createLi);
    inputHabit.value = '';
    updateProgress(); // Update Progress Count

}

habitList.addEventListener('click', function(e){
    // Delete.
        if(e.target.classList.contains('ti-trash')){
            e.target.closest('li').remove();
            updateProgress(); // Update Progress Count
        };

    // Completed.
        if(e.target.closest('svg')){
            const li = e.target.closest('li')
            li.classList.toggle('completed')
            updateProgress(); // Update Progress Count
        }

    // Edit.
        if(e.target.closest('.ti-edit')){
            const habitLi = e.target.closest('li');
            const p = habitLi.querySelector('p');

            const createInput = document.createElement('input');
            createInput.type = 'text';
            createInput.value = p.textContent;

            habitLi.replaceChild(createInput, p);
            createInput.focus();

            createInput.addEventListener('keydown', function(e){
                if(e.key === 'Enter'){
                    const newP = document.createElement('p');
                    newP.textContent = createInput.value.trim();
                    habitLi.replaceChild(newP, createInput);
                }
            }
        )};
    });

updateProgress();