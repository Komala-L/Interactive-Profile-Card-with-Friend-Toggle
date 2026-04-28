const istatus = document.querySelector("h5");
const btn = document.querySelector("#add");
let flag = 0;

btn.addEventListener("click",function() {
    if(flag == 0) {
        istatus.innerHTML = "Friends"
        istatus.style.color = "green"
        btn.innerHTML = "Remove"
        flag=1
    } else {
        istatus.innerHTML = "Stranger"
        istatus.style.color = "red"
        btn.innerHTML = "Add Friend"
        flag=0
    }
})