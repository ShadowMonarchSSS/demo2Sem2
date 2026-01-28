function reload() {const InputElement = document.querySelector('.input-element')
const textContent = document.querySelectorAll('.textElement').forEach((Element)=>{
   InputElement.addEventListener('keydown', ()=>{
        Element.innerHTML = InputElement.value
    })
})
let  count = 0
document.querySelector('.dark-mode').addEventListener('click',()=>{
    if (count % 2 === 0) {
        document.body.classList.add('dark-mode')
        count++
    } else {
        document.body.classList.remove('dark-mode')
        count++;
    }
})

let count1 = true
document.querySelector('.rearrange').addEventListener('click',()=>{
    if (count1 ===true){document.querySelector('.font-types').classList.add('oneLine')
    count1= false
}
     else if (count1 === false) {
         document.querySelector('.font-types').classList.remove('oneLine')
         count1 = true
    }
})}
document.querySelector('.select-size').addEventListener('change', (e) => {
  document.querySelectorAll('.textElement').forEach(el => {
    el.classList.remove('small-text', 'medium-text', 'large-text');

    if (e.target.value === 'small') {
      el.classList.add('small-text');
    } else if (e.target.value === 'medium') {
      el.classList.add('medium-text');
    } else if (e.target.value === 'large') {
      el.classList.add('large-text');
    }
  });
});


reload()
document.querySelector('.reload').addEventListener('click',()=>{
    document.querySelectorAll('.textElement')
      .forEach(el => el.innerHTML = '');
      const inputElement = document.querySelector('.input-element')
      inputElement.value = ''

})
