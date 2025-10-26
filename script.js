// const words = [
//     "apple",
//     "mystery",
//     "jungle",
//     "planet",
//     "rocket",
//     "shadow",
//     "window",
//     "castle",
//     "breeze",
//     "dragon",
//     "puzzle",
//     "storm",
//     "island",
//     "candle",
//     "whisper"
// ];

const wordHints = {
  apple: "A red or green fruit that keeps the doctor away",
  mystery: "Something difficult or impossible to explain",
  jungle: "A dense forest with wild animals",
  planet: "A celestial body orbiting a star",
  rocket: "Used to travel to space",
  shadow: "Dark shape formed by blocking light",
  window: "You look through it from a room",
  castle: "A large building where kings and queens lived",
  breeze: "A light and gentle wind",
  dragon: "A mythical fire-breathing creature",
  puzzle: "A game that tests problem-solving skills",
  storm: "Heavy rain with thunder and lightning",
  island: "Land surrounded by water",
  candle: "Wax stick that gives light when burned",
  whisper: "Speaking very softly"
};


const words=[]
for (let key in wordHints){
    words.push(key)
}
console.log(words)
let random_word = words[Math.floor(Math.random() * words.length)]
console.log(random_word)
let hints=document.querySelector(".hint")
hints.textContent=wordHints[random_word]

array = []
for (let i = 0; i < random_word.length; i++) {
    array.push(random_word[i])
}

console.log(array)
let array2 = []
for (let i = 0; i < array.length; i++) {
    array2.push("_")

}
console.log(array2)

let lives =10;
let button = document.querySelector(".check")
button.addEventListener("click", (e) => {
    let character = document.querySelector("#input-guess").value
    let result = document.querySelector("#result")
    if (array.includes(character)) {
        let index = array.indexOf(character)
        array2[index] = character
        let result2 = document.querySelector("#frist_result")
        lives--;
        result2.textContent = array2.join(" ")
        document.querySelector("#final").style.display="none"
        result.style.display="none"
        

    }
    else {
         result.style.display="block"
        lives --;
        result.textContent = `Wrong input ,try Again ! you have ${lives} chance left`
        

    }
    if(array2.includes("_") === false){
         let final=document.querySelector("#final")
         final.style.display="block"
         final.textContent=`Guess the correct word ,you have win the game and still have ${lives} left`

    }
    if (lives <0){
        result.style.display="block"
        document.querySelector("#input-guess").disabled=true;
         document.querySelector(".check").disabled=true;
          result.textContent = `Wrong input ,loss the game ! you have ${lives} chance left`
    }
})


