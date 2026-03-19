const allBtn = document.getElementById('all-btn');
const thrivingBtn = document.getElementById('thriving-btn');
const strugglingBtn = document.getElementById('struggling-btn');

const thrivingMoveBtn = document.querySelectorAll('.thriving-move-btn');
const strugglingMoveBtn = document.querySelectorAll('.struggling-move-btn');

const mainContents = document.getElementById('mainContents');
const allSection = document.getElementById('allSection');
const thrivingSection = document.getElementById('thrivingSection');
const strugglingSection = document.getElementById('strugglingSection');



const buttons = [allBtn , thrivingBtn , strugglingBtn];
const displaySections = [allSection , thrivingSection , strugglingSection] 

// button toggling 
const btnToggling = (id) => {
    buttons.forEach(btn => {
        btn.classList.remove('btn-neutral');
    });
    id.classList.add('btn-neutral');

}


document.addEventListener('click' , (e) => {
    if(e.target.classList.contains('thriving-move-btn')){

        // console.log(e.target.parentNode);
        const treeCard = e.target.parentNode
        thrivingSection.appendChild(treeCard)
        
    }

    if(e.target.classList.contains('struggling-move-btn')){
        const treeCard = e.target.parentNode
        strugglingSection.appendChild(treeCard)
    }
   showHidden()
})


function displaySection(id){
    displaySections.forEach(section => {
        section.classList.add('hidden');
    })
    id.classList.remove('hidden');
    // console.log(id.children.length);
    showHidden()
    
}

function showHidden(){
    displaySections.forEach(section => {
        // console.log(section.querySelector('.hidden-section'));
        const existing = section.querySelector('.hidden-section');  //cleaning hidden section
        if(existing) existing.remove()  //cleaning hidden section
        if(section.childElementCount === 0){
            const hiddenSection = document.createElement('div');
            hiddenSection.classList.add('hidden-section')
            hiddenSection.innerHTML = `
                <div class="flex justify-center items-center p-20 ">
                    <h2 class="text-5xl text-center">No Trees Available</h2>
                </div>
            `
            section.appendChild(hiddenSection)
        }
    })
}

showHidden()




