const softBtn= document.getElementById('softMode');
const hardBtn= document.getElementById('hardMode');

const softTasks= document.getElementById("softTasks");
const hardTasks= document.getElementById("hardTasks");

const taskHeading= document.getElementById('taskHeading');
const startBtn=document.getElementById('startChallenge');

softBtn.addEventListener('click', function(){
    softTasks.classList.remove('hidden');
    hardTasks.classList.add('hidden');
    taskHeading.classList.remove('hidden');
    startBtn.classList.remove('hidden');

});
hardBtn.addEventListener('click', function() {
    hardTasks.classList.remove('hidden');
    softTasks.classList.add('hidden');
    taskHeading.classList.remove('hidden');
    startBtn.classList.remove('hidden');
});