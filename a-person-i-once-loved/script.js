// if (location.hostname != "giftycreative.com") {
//   location.assign("https://giftycreative.com/");
// }

const docW = document.documentElement.clientWidth;
const docH = document.documentElement.clientHeight;
if (docW < 600) {
  document.body.style = `--h: calc(0.7 * ${docW} / ${docH * 0.58})`;
}

const body = document.body;

body.insertAdjacentHTML(
  "beforeend",
  `
  <div class="container"></div>

  <div class="container textarea">
    <div class="pu">
      <div class="t">
        <div class="b"><div></div></div>
        <div class="b"><div></div></div>
        <div class="b">
          <div></div>
          <div></div>
        </div>
      </div>
      <div class="c">
        <p>Tulis Pesan</p>
        <textarea></textarea>
        <button>Kirim</button>
      </div>
    </div>
  </div>

  <div class="container alert kosong">
    <div class="pu">
      <div class="t">
        <div class="b"><div></div></div>
        <div class="b"><div></div></div>
        <div class="b">
          <div></div>
          <div></div>
        </div>
      </div>
      <div class="c">
        <p>Jangan dikosongin yaa 😭</p>
        <button class="btn-ok-kosong">OK</button>
      </div>
    </div>
  </div>

  <div class="container alert kirim-wa">
    <div class="pu">
      <div class="t">
        <div class="b"><div></div></div>
        <div class="b"><div></div></div>
        <div class="b">
          <div></div>
          <div></div>
        </div>
      </div>
      <div class="c">
        <p>Kirim pesannya ke wa aku yaa</p>
        <button class="btn-kirim-wa">OK</button>
      </div>
    </div>
  </div>

  <div class="container alert loading">
    <div class="pu">
      <div class="t">
        <div class="b"><div></div></div>
        <div class="b"><div></div></div>
        <div class="b">
          <div></div>
          <div></div>
        </div>
      </div>
      <div class="c">
        <div class="loader"></div>
        <p>Mengirim pesan...</p>
      </div>
    </div>
  </div>

  <div class="container alert success">
    <div class="pu">
      <div class="t">
        <div class="b"><div></div></div>
        <div class="b"><div></div></div>
        <div class="b">
          <div></div>
          <div></div>
        </div>
      </div>
      <div class="c">
        <p>Pesan berhasil dikirim 🎉</p>
        <button class="btn-ok-success">OK</button>
      </div>
    </div>
  </div>

  <div class="hide"></div>
`,
);

if (musik) {
  var musikAudio = new Audio(musik);
  musikAudio.autoplay = true;
  musikAudio.loop = true;
}

const bg = document.querySelector(".bg");
const bgv = bg.querySelector(".v");
const bgh = bg.querySelector(".h");

const rawv = bg.clientWidth / 42;
const resultv = rawv % 1 === 0.5 ? Math.ceil(rawv) : Math.round(rawv);

const rawh = bg.clientHeight / 42;
const resulth = rawh % 1 === 0.5 ? Math.ceil(rawh) : Math.round(rawh);

for (let i = 0; i < resultv; i++) {
  const newDiv = document.createElement("div");
  bgv.appendChild(newDiv);
}

for (let i = 0; i < resulth; i++) {
  const newDiv = document.createElement("div");
  bgh.appendChild(newDiv);
}

console.log(resultv);

const container = document.querySelector(".container");
let ind = 0;
function createContent() {
  container.innerHTML = "";
  // if (ind == konten.length) {
  //   container.classList.remove("show");

  //   openC.style.opacity = 1;
  //   ind = 0;
  //   return;
  // }

  if (ind == konten.length) {
    container.classList.remove("show");

    if (nomorWhatsapp == "") {
      openC.style.opacity = 1;
    } else {
      // tampilkan popup textarea
      const textareaPopup = document.querySelector(".container.textarea");
      textareaPopup.classList.add("show");

      // fokus otomatis ke textarea
      const textarea = textareaPopup.querySelector("textarea");
      setTimeout(() => textarea.focus(), 300);
    }

    ind = 0;
    return;
  }

  const puE = document.createElement("div");
  puE.classList.add("pu");

  const tE = document.createElement("div");
  tE.classList.add("t");

  tE.innerHTML = `
      <div class="b">
        <div></div>
      </div>
      <div class="b">
        <div></div>
      </div>
      <div class="b">
        <div></div>
        <div></div>
      </div>`;

  const cE = document.createElement("div");
  cE.classList.add("c");

  const imgE = document.createElement("img");
  imgE.height = 150;
  imgE.style.marginBottom = "16px";
  imgE.src = konten[ind].gambar;

  if (konten[ind].height) {
    imgE.height = konten[ind].height;
  }

  const pE = document.createElement("p");
  pE.innerHTML = konten[ind].ucapan;

  const btnE = document.createElement("button");
  btnE.innerHTML = "OK";
  btnE.addEventListener("click", createContent);

  cE.appendChild(imgE);
  cE.appendChild(pE);
  cE.appendChild(btnE);
  puE.appendChild(tE);
  puE.appendChild(cE);

  container.appendChild(puE);
  ind++;
}
// createContent();

konten.forEach((element) => {
  const hideC = document.querySelector(".hide");
  const imgE = document.createElement("img");
  imgE.src = element.gambar;
  hideC.append(imgE);
});

const openC = document.querySelector(".open");
function startUcapan() {
  openC.style.opacity = 0;
  container.classList.add("show");
  createContent();
  if (musik) musikAudio.play();
}

const mailIcon = document.querySelector(".mail-icon");
mailIcon.addEventListener("click", startUcapan);

// KIRIM PESAN
const textareaPopup = document.querySelector(".container.textarea");
const textarea = textareaPopup.querySelector("textarea");
const btnKirim = textareaPopup.querySelector("button");

const alertKosong = document.querySelector(".alert.kosong");
const btnOkKosong = document.querySelector(".btn-ok-kosong");

const alertLoading = document.querySelector(".alert.loading");
const alertKirimWa = document.querySelector(".alert.kirim-wa");
const btnKirimWa = document.querySelector(".btn-kirim-wa");
const alertSuccess = document.querySelector(".alert.success");
const btnOkSuccess = document.querySelector(".btn-ok-success");

// Saat textarea popup muncul — otomatis fokus
textareaPopup.addEventListener("transitionend", () => textarea.focus());
setTimeout(() => textarea.focus(), 400);

// Saat klik kirim
btnKirim.addEventListener("click", () => {
  const pesan = textarea.value.trim();

  if (pesan === "") {
    textareaPopup.classList.remove("show");
    alertKosong.classList.add("show");
    return;
  }

  console.log(pesan);

  // Jika ada isi
  textareaPopup.classList.remove("show");
  alertKirimWa.classList.add("show");

  btnKirimWa.addEventListener("click", () => {
    alertKirimWa.classList.remove("show");
    location.assign(`https://wa.me/${nomorWhatsapp}?text=${pesan}`);
    // Reset isi textarea
    openC.style.opacity = 1;
    textarea.value = "";
  });

  // alertLoading.classList.add("show");

  // sendToDb(`<span>Pesan :</span><br>${pesan}`, async () => {
  //   alertLoading.classList.remove("show");
  //   alertSuccess.classList.add("show");
  // });

  // Simulasi mengirim pesan
  // setTimeout(() => {
  //   alertLoading.classList.remove("show");
  //   alertSuccess.classList.add("show");
  // }, 1000);
});

function sendToDb(pesan, next) {
  var data = new FormData();
  data.append("pesan", pesan);

  fetch("func.php?act=add", {
    method: "POST",
    body: data,
  })
    .then((res) => res.json())
    .then(async (data) => {
      if (data.Status == 200) {
        next();
      }
    });
}

// Tombol OK dari alert kosong
btnOkKosong.addEventListener("click", () => {
  alertKosong.classList.remove("show");
  textareaPopup.classList.add("show");
  textarea.focus();
});

// Tombol OK setelah sukses terkirim
btnOkSuccess.addEventListener("click", () => {
  alertSuccess.classList.remove("show");
  // Reset isi textarea
  openC.style.opacity = 1;
  textarea.value = "";
});

window.addEventListener("load", () => {
  const preload = document.querySelector(".preload");
  preload.style = `transition: 1s ease all; opacity: 0;`;
  setTimeout(() => {
    bg.classList.add("show");
    openC.classList.add("show");
  }, 800);
  setTimeout(() => {
    preload.remove();
  }, 1000);
});
