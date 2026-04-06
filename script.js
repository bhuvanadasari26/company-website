const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

document.addEventListener("mousemove", (e) => {
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";

  follower.style.top = e.clientY - 15 + "px";
  follower.style.left = e.clientX - 15 + "px";
});