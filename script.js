 const checkBtn = document.getElementById('check-btn');

function checkPalindrome(){
   const  textInput = document.getElementById('text-input');
    const result = document.querySelector('.result');
     
  
    if(textInput) {
       let inputVal = textInput.value.trim().toLowerCase();

       let num = inputVal.split('').reverse().join('');

       textInput.value = '';

 
   if(inputVal === num){
       result.textContent = `"${inputVal}" is a palindrome`;
        result.style.color = '#433BFF'
       return
    }
    else{
          result.textContent = `${inputVal } is not a palindrome`;
          result.style.color = '#ff0000'
         return
    }
     
    }
      else{
          result.textContent = `Please enter a word or a phrase`;
          result.style.color = '#ff7d04'
         return
    }
}
  

checkBtn.addEventListener('click', checkPalindrome)