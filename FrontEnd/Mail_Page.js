
const screen = document.getElementById("showing_msg")
const btn = document.getElementById("send_msg")
const input = document.getElementById("input")
const Your = document.getElementsByClassName("your_msg message")
const op = document.getElementsByClassName("opt_msg message")

const socket = io();

let user_name = prompt("Enter Your Name Here !!")

console.log(user_name)

socket.emit("name", user_name);
// socket.emit("msg", input.innerText);



function send() {
    if(!input.value){
        alert("msg must be in input")
    }else{
        console.log("starting...");
        const data = input.value;
        console.log(data)
        const sent = document.createElement("div")
        sent.classList.add("your_msg", "message");
        // sent.id = "your_msg message"
        sent.innerHTML = data
        screen.appendChild(sent);
        socket.emit("msg", input.value);
        input.value = ""
        console.log("sending..");
    }
}
socket.on("msg", (msg) => {

    const received = document.createElement("div");

    received.classList.add("opt_msg", "message");

    received.innerHTML = msg;

    screen.appendChild(received);

});



// btn.addEventListener(onclick, () =>{
//     console.log("starting...");
//     const data = input.innerHTML;
//     console.log(data)
//     const div = document.createElement(div)
//     div.append(data)
//     console.log("sending..");
//     input.value == ""
// })