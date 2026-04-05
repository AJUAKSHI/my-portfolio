// ------ Dark Mode -------

const themeBtn= document.getElementById('theme-btn')

themeBtn.addEventListener('click', function(){
    document.body.classList.toggle('dark')
    
    if (document.body.classList.contains('dark')){
        themeBtn.textContent = '☀️ Light'
    }
    else {
        themeBtn.textContent = '🌙 Dark'
    }
})

// ----typing animations -------

const typedText = document.getElementById('typed')
const words = ['Akshith K.', 'a CS Student.','a Web Developer.']
let wordIndex = 0
let letterIndex = 0
setInterval(function(){
    const currentWord = words[wordIndex]
    typedText.textContent = currentWord.slice(0, letterIndex)
    letterIndex++

    if (letterIndex > currentWord.length +10){
        letterIndex = 0
        wordIndex = (wordIndex + 1) % words.length
    }
},100)