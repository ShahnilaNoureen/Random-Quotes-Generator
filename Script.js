function generator(){
let quotes= [
"I think, therefore I am.",
"To be, or not to be: that is the question.",
"The only thing we have to fear is fear itself.",
"I have a dream.",
"That which does not kill us makes us stronger.",
"Life is what happens when you're busy making other plans.",
"The journey of a thousand miles begins with a single step.",
"The unexamined life is not worth living." ,
"Believe you can and you're halfway there.",
"Just one small positive thought in the morning can change your whole day.",
"Opportunities don't happen, you create them.",
"Love your family, work super hard, live your passion.",
"It is never too late to be what you might have been.",
"Life is made of ever so many partings welded together",
"Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.",
"Believe you can and you're halfway there.",
"Believe you can and you're halfway there.",
"The only person you are destined to become is the person you decide to be.",
"The question isn't who is going to let me; it's who is going to stop me.",
]

let result = Math.floor(Math.random()* quotes.length);
document.getElementById("data").textContent= quotes[result];
}
