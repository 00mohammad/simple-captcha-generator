const text = "0123456789ABCDEFJHIGKLMNOPQRSTUVWXYZ";
let captcha = "";
let rendomCharIndex;

for (let i = 0; i < 5; i++) {
  rendomCharIndex = Math.floor(Math.random() * text.length);
  captcha += text[rendomCharIndex];
}
alert(`please Enter the Captcha ${captcha}`)